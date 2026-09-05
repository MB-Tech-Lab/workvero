import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createWorkveroEngine } from "@/lib/workvero-engine";
import { PLATFORMS, isSupportedPlatform } from "@/lib/platforms";

import { apiGetWorkspace } from "@/lib/workspace";

/**
 * POST /api/v1/channels/connect
 *
 * Returns the provider's OAuth/connect URL for the given platform.
 * The provider handles the entire connection flow (OAuth, page selection, etc.)
 * and redirects back to our callback URL when done.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const workspace = await apiGetWorkspace(supabase);
  if (!workspace)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { platform } = await request.json();

  if (!isSupportedPlatform(platform)) {
    return NextResponse.json(
      { error: `Unsupported platform. Must be one of: ${PLATFORMS.join(", ")}` },
      { status: 400 }
    );
  }

  // Intercept Telegram connections
  if (platform === "telegram") {
    return NextResponse.json({ authUrl: "/dashboard/channels/telegram/connect" });
  }

  const engine = createWorkveroEngine();

  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const callbackUrl = `${appUrl}/dashboard/channels/callback`;

    // Provider handles everything: OAuth, page selection, Bluesky credentials, Telegram code
    const authUrl = await engine.connections.getConnectUrl(
      { workspaceId: workspace.id },
      platform,
      callbackUrl
    );

    return NextResponse.json({ authUrl });
  } catch (error) {
    console.error("Failed to get connect URL:", error);
    return NextResponse.json(
      { error: `Connection failed: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 }
    );
  }
}
