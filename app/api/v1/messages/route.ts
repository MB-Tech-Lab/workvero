import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createWorkveroEngine } from "@/lib/workvero-engine";
import { messagePreview } from "@/lib/message-preview";
import { apiGetWorkspace } from "@/lib/workspace";

/**
 * GET /api/v1/messages?conversationId=...
 *
 * Fetches messages from the provider API (source of truth) instead of a local mirror.
 */
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const workspace = await apiGetWorkspace(supabase);
  if (!workspace) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const conversationId = request.nextUrl.searchParams.get("conversationId");
  if (!conversationId) {
    return NextResponse.json({ error: "conversationId required" }, { status: 400 });
  }

  const { data: conversation, error: conversationError } = await supabase
    .from("conversations")
    .select("id, workspace_id")
    .eq("id", conversationId)
    .eq("workspace_id", workspace.id)
    .maybeSingle();

  if (conversationError || !conversation) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  try {
    const { data: messages, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversation.id)
      .order("created_at", { ascending: true });

    if (error) throw error;

    return NextResponse.json(messages || []);
  } catch (error) {
    console.error("Failed to fetch messages:", error);
    return NextResponse.json(
      { error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/v1/messages
 *
 * Sends a message via provider API. No local message storage — provider is the source of truth.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const workspace = await apiGetWorkspace(supabase);
  if (!workspace) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { conversationId, text } = body;

  if (!conversationId || !text) {
    return NextResponse.json(
      { error: "conversationId and text required" },
      { status: 400 }
    );
  }

  // Must belong to the active workspace; never trust client-supplied IDs.
  const { data: conversation, error: conversationError } = await supabase
    .from("conversations")
    .select("*, channels(id, provider, provider_account_id)")
    .eq("id", conversationId)
    .eq("workspace_id", workspace.id)
    .maybeSingle();

  if (conversationError || !conversation) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  const channel = (conversation.channels as unknown) as { id: string, provider: string, provider_account_id: string } | null;
  if (!channel?.provider_account_id) {
    return NextResponse.json({ error: "Invalid channel" }, { status: 400 });
  }

  // Send via Workvero Engine
  try {
    const engine = createWorkveroEngine();
    const res = await engine.messaging.sendInboxMessage(
      {
        workspaceId: workspace.id,
        connectionId: channel.id,
        provider: channel.provider,
        providerAccountId: channel.provider_account_id
      },
      channel.id,
      conversationId,
      text
    );

    const messageId = res.messageId ?? null;

    // Update conversation's last message info (Workvero-specific metadata)
    await supabase
      .from("conversations")
      .update({
        last_message_at: new Date().toISOString(),
        last_message_preview: messagePreview(text),
      })
      .eq("id", conversationId)
      .eq("workspace_id", workspace.id);

    // Return a message-shaped response for the UI's optimistic update
    return NextResponse.json(
      {
        id: messageId ?? `sent-${Date.now()}`,
        conversation_id: conversationId,
        direction: "outbound",
        text,
        attachments: null,
        quick_reply_payload: null,
        postback_payload: null,
        callback_data: null,
        platform_message_id: messageId,
        sent_by_flow_id: null,
        sent_by_node_id: null,
        sent_by_user_id: user.id,
        status: "sent",
        created_at: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to send message via provider API:", error);
    return NextResponse.json(
      { error: `Failed to send message: ${error}` },
      { status: 500 }
    );
  }
}
