import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createWorkveroEngine } from "@/lib/workvero-engine";
import { isSupportedPlatform } from "@/lib/platforms";

import { apiGetWorkspace } from "@/lib/workspace";

/**
 * POST /api/v1/channels/sync
 *
 * Syncs all provider accounts as channels for the current workspace.
 * Creates new channels for accounts not yet in the DB.
 * Deactivates channels whose provider accounts no longer exist.
 */
export async function POST() {
  const supabase = await createClient();
  const workspace = await apiGetWorkspace(supabase);
  if (!workspace)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const engine = createWorkveroEngine();

  try {
    const providerAccounts = await engine.accounts.listAccounts({ workspaceId: workspace.id });

    // Get existing channels for this workspace
    const { data: existingChannels } = await supabase
      .from("channels")
      .select("*")
      .eq("workspace_id", workspace.id);

    const existingByProviderId = new Map(
      (existingChannels ?? []).map((c) => [(c as any).provider_account_id, c])
    );

    // The SDK type doesn't declare profilePicture but the API returns it
    const providerAccountIds = new Set(providerAccounts.map((a: { id?: string }) => a.id).filter(Boolean));
    let created = 0;
    let updated = 0;
    const skipped: string[] = [];
    const failed: string[] = [];

    for (const account of providerAccounts) {
      if (!account.id) continue;
      if (!isSupportedPlatform(account.platform)) {
        if (account.platform) skipped.push(account.platform);
        continue;
      }
      const acc = account as typeof account & { profilePicture?: string };
      const profilePic = acc.profilePicture || null;

      const existing = existingByProviderId.get(account.id);

      if (existing) {
        if (
          existing.username !== (account.username || null) ||
          existing.display_name !== (account.name || account.username || null) ||
          existing.profile_picture !== profilePic
        ) {
          await supabase
            .from("channels")
            .update({
              username: account.username || null,
              display_name: account.name || account.username || null,
              profile_picture: profilePic,
            })
            .eq("id", existing.id);
          updated++;
        }
      } else {
        const payload: any = {
          workspace_id: workspace.id,
          platform: account.platform,
          provider: account.platform === 'telegram' ? 'telegram' : 'meta',
          provider_account_id: account.id,
          username: account.username || null,
          display_name: account.name || account.username || null,
          profile_picture: profilePic,
          is_active: true,
        };
        const { error: insertErr } = await supabase.from("channels").insert(payload);
        if (insertErr) {
          console.error("[channels/sync] channel insert failed:", insertErr);
          failed.push(`${account.platform}: ${insertErr.message}`);
          continue;
        }
        created++;
      }
    }

    // Deactivate channels whose provider accounts no longer exist
    let deactivated = 0;
    for (const channel of existingChannels ?? []) {
      const providerId = (channel as any).provider_account_id;
      if (providerId && !providerAccountIds.has(providerId) && channel.is_active) {
        await supabase
          .from("channels")
          .update({ is_active: false })
          .eq("id", channel.id);
        deactivated++;
      }
    }

    // Return updated channel list
    const { data: channels } = await supabase
      .from("channels")
      .select("*")
      .eq("workspace_id", workspace.id)
      .order("created_at", { ascending: false });

    return NextResponse.json({
      channels: channels ?? [],
      synced: {
        created,
        updated,
        deactivated,
        conversationsImported: 0,
        skipped: [...new Set(skipped)],
        failed,
      },
    });
  } catch (error) {
    console.error("Failed to sync channels:", error);
    return NextResponse.json(
      { error: `Failed to sync channels: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500 }
    );
  }
}
