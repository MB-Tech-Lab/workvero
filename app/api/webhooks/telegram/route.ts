import { NextRequest, NextResponse } from "next/server";
import { createWorkveroEngine } from "@/lib/workvero-engine";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  // Read the secret token from the header
  const secretToken = request.headers.get("X-Telegram-Bot-Api-Secret-Token");

  if (!secretToken) {
    return new NextResponse("Missing secret token", { status: 401 });
  }

  try {
    const supabase = await createClient();

    // The secret token is our channel.id
    // We can look up the channel and its workspace
    const { data: channel, error } = await supabase
      .from("channels")
      .select("id, workspace_id, is_active")
      .eq("id", secretToken)
      .single();

    if (error || !channel) {
      console.warn(`[telegram webhook] Channel not found for token: ${secretToken}`);
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!channel.is_active) {
      return new NextResponse("Channel is disabled", { status: 403 });
    }

    const payload = await request.json();

    // Forward to Workvero Engine
    const engine = createWorkveroEngine();
    await engine.webhooks.parseAndProcessWebhook(
      {
        provider: "telegram",
        workspaceId: channel.workspace_id,
        connectionId: channel.id,
      },
      payload
    );

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("[telegram webhook] Processing error:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  // Telegram doesn't do GET verification like Meta, so this is just a health check
  return new NextResponse("Telegram Webhook Endpoint OK", { status: 200 });
}
