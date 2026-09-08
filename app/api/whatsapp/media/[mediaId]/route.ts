import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { apiGetWorkspace } from "@/lib/workspace";
import { getMediaUrl, downloadMedia } from "@/lib/whatsapp/meta-api";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ mediaId: string }> }
) {
  const { mediaId } = await params;

  if (!mediaId) {
    return NextResponse.json({ error: "mediaId is required" }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const workspace = await apiGetWorkspace(supabase);
  if (!workspace) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Find a message in this workspace that has this mediaId in its attachments
  // We use the JSON path operator to check if any object in the array has url matching the proxy url
  const { data: messages, error: messagesError } = await supabase
    .from("messages")
    .select("id, conversation_id, conversations!inner(channel_id, channels!inner(whatsapp_config!inner(access_token)))")
    .eq("conversations.workspace_id", workspace.id)
    .not("attachments", "is", null)
    .contains("attachments", [{ url: `/api/whatsapp/media/${mediaId}` }])
    .limit(1);

  if (messagesError) {
    console.error("Error querying messages for media authorization:", messagesError);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }

  if (!messages || messages.length === 0) {
    // If not found, check if it's the newer path format if needed, but the webhook parser explicitly uses `/api/whatsapp/media/${mediaId}`
    return NextResponse.json({ error: "Not found or unauthorized" }, { status: 404 });
  }

  const message = messages[0];
  const channel = (message.conversations as any).channels;
  let whatsappConfig = channel?.whatsapp_config;
  if (Array.isArray(whatsappConfig)) {
    whatsappConfig = whatsappConfig[0];
  }

  if (!whatsappConfig || !whatsappConfig.access_token) {
    console.error(`No whatsapp_config or access_token found for channel ${channel?.id}`);
    return NextResponse.json({ error: "Invalid channel configuration" }, { status: 500 });
  }

  const accessToken = whatsappConfig.access_token;

  try {
    // 1. Fetch the CDN URL from Meta
    const mediaInfo = await getMediaUrl({ mediaId, accessToken });
    
    // 2. Download the bytes from Meta
    const { buffer, contentType } = await downloadMedia({
      downloadUrl: mediaInfo.url,
      accessToken,
    });

    // 3. Stream back to the client
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, immutable",
      },
    });
  } catch (err: any) {
    console.error(`Error downloading media ${mediaId}:`, err);
    return NextResponse.json(
      { error: "Failed to fetch media from Meta" },
      { status: 502 }
    );
  }
}
