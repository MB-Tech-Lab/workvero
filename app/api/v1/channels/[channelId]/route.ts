import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createWorkveroEngine } from "@/lib/workvero-engine";
import { apiGetWorkspace } from "@/lib/workspace";

/**
 * DELETE /api/v1/channels/[channelId]
 *
 * Permanently deletes a channel: disconnects the account on the provider first
 * (otherwise /api/v1/channels/sync would re-create it from listAccounts),
 * then deletes the local row (cascades conversations, contact links, etc.).
 */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ channelId: string }> }
) {
  const { channelId } = await params;
  const supabase = await createClient();
  const workspace = await apiGetWorkspace(supabase);
  if (!workspace)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: rawChannel } = await supabase
    .from("channels")
    .select("id, provider, provider_account_id, platform")
    .eq("id", channelId)
    .eq("workspace_id", workspace.id)
    .single();

  const channel = rawChannel as any;

  if (!channel)
    return NextResponse.json({ error: "Channel not found" }, { status: 404 });

  if (channel.platform !== "meta_whatsapp") {
    try {
      const engine = createWorkveroEngine();
      await engine.accounts.deleteAccount(
        {
          workspaceId: workspace.id,
          connectionId: channel.id,
          provider: channel.provider,
          providerAccountId: channel.provider_account_id
        },
        channel.id
      );
    } catch (err) {
      console.warn("Best-effort engine disconnect failed:", err);
    }
  }

  const { error } = await supabase
    .from("channels")
    .delete()
    .eq("id", channelId)
    .eq("workspace_id", workspace.id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
