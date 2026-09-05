import { createClient } from "@supabase/supabase-js";
import { Database } from "@/lib/types/database";
import { decrypt } from "./encryption";

/**
 * Service-role client for securely accessing credentials without RLS interference.
 * Must ONLY be used server-side.
 */
function getAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing Supabase admin credentials");
  }

  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Resolves the decrypted credentials for a given WhatsApp channel ID.
 * Returns null if the configuration doesn't exist.
 */
export async function getWhatsAppCredentials(channelId: string, expectedWorkspaceId: string) {
  const adminClient = getAdminClient();

  const { data, error } = await adminClient
    .from("whatsapp_config")
    .select("phone_number_id, access_token, verify_token, workspace_id")
    .eq("channel_id", channelId)
    .single();

  if (error || !data) {
    return null;
  }

  // Double-check tenant isolation since we bypassed RLS
  if (data.workspace_id !== expectedWorkspaceId) {
    throw new Error("Tenant isolation violation: credential requested across workspace boundaries");
  }

  return {
    phoneNumberId: data.phone_number_id,
    accessToken: data.access_token ? decrypt(data.access_token) : null,
    verifyToken: data.verify_token ? decrypt(data.verify_token) : null,
  };
}

/**
 * Resolves the decrypted credentials for a given Instagram channel ID.
 * Returns null if the configuration doesn't exist.
 */
export async function getInstagramCredentials(channelId: string, expectedWorkspaceId: string) {
  const adminClient = getAdminClient();

  const { data, error } = await adminClient
    .from("instagram_config")
    .select("ig_user_id, page_id, access_token, workspace_id")
    .eq("channel_id", channelId)
    .single();

  if (error || !data) {
    return null;
  }

  // Double-check tenant isolation since we bypassed RLS
  if (data.workspace_id !== expectedWorkspaceId) {
    throw new Error("Tenant isolation violation: credential requested across workspace boundaries");
  }

  return {
    igUserId: data.ig_user_id,
    pageId: data.page_id,
    accessToken: data.access_token ? decrypt(data.access_token) : null,
  };
}

/**
 * Resolves the decrypted credentials for a given Facebook channel ID.
 * Returns null if the configuration doesn't exist.
 */
export async function getFacebookCredentials(channelId: string, expectedWorkspaceId: string) {
  const adminClient = getAdminClient();

  const { data, error } = await adminClient
    .from("facebook_config")
    .select("page_id, access_token, workspace_id")
    .eq("channel_id", channelId)
    .single();

  if (error || !data) {
    return null;
  }

  // Double-check tenant isolation since we bypassed RLS
  if (data.workspace_id !== expectedWorkspaceId) {
    throw new Error("Tenant isolation violation: credential requested across workspace boundaries");
  }

  return {
    pageId: data.page_id,
    accessToken: data.access_token ? decrypt(data.access_token) : null,
  };
}

/**
 * Resolves the decrypted credentials for a given Telegram channel ID.
 * Returns null if the configuration doesn't exist.
 */
export async function getTelegramCredentials(channelId: string, expectedWorkspaceId: string) {
  const adminClient = getAdminClient();

  const { data, error } = await adminClient
    .from("telegram_config")
    .select("bot_id, username, bot_token, workspace_id")
    .eq("channel_id", channelId)
    .single();

  if (error || !data) {
    return null;
  }

  // Double-check tenant isolation since we bypassed RLS
  if (data.workspace_id !== expectedWorkspaceId) {
    throw new Error("Tenant isolation violation: credential requested across workspace boundaries");
  }

  return {
    botId: data.bot_id,
    username: data.username,
    botToken: data.bot_token ? decrypt(data.bot_token) : null,
  };
}
