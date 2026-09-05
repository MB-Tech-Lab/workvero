"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Plug, Save, Check, Loader2, RotateCcw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { SettingsPanelHead } from "./settings-panel-head";

export function WhatsAppConfig({
  workspaceId,
  canEditSettings,
}: {
  workspaceId: string;
  canEditSettings: boolean;
}) {
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [resetting, setResetting] = useState(false);

  const [phoneNumberId, setPhoneNumberId] = useState("");
  const [wabaId, setWabaId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [verifyToken, setVerifyToken] = useState("");
  const [mirrorMedia, setMirrorMedia] = useState(true);

  const [connectionStatus, setConnectionStatus] = useState("unknown");
  const [statusMessage, setStatusMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchConfig = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/whatsapp/config");
      const payload = await res.json();

      if (payload.config) {
        setPhoneNumberId(payload.config.phone_number_id || "");
        setWabaId(payload.config.waba_id || "");
        setAccessToken("••••••••••••••••");
        setVerifyToken("");
        setMirrorMedia(payload.config.mirror_inbound_media !== false);
      }

      if (payload.connected) {
        setConnectionStatus("connected");
      } else {
        setConnectionStatus("disconnected");
        setStatusMessage(payload.message || "");
      }
    } catch (err) {
      console.error(err);
      setConnectionStatus("disconnected");
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  useEffect(() => {
    if (workspaceId) {
      fetchConfig();
    }
  }, [workspaceId, fetchConfig]);

  async function handleSave() {
    if (!phoneNumberId.trim()) {
      setError("Phone Number ID is required");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSaved(false);

      const payload = {
        phone_number_id: phoneNumberId.trim(),
        waba_id: wabaId.trim() || null,
        verify_token: verifyToken.trim() || null,
        access_token: accessToken === "••••••••••••••••" ? undefined : accessToken.trim(),
      };

      const res = await fetch("/api/v1/whatsapp/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Failed to save configuration");
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      fetchConfig();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setSaving(false);
    }
  }

  async function handleTest() {
    try {
      setTesting(true);
      const res = await fetch("/api/v1/whatsapp/config");
      const payload = await res.json();
      if (payload.connected) {
        setConnectionStatus("connected");
        setStatusMessage("");
      } else {
        setConnectionStatus("disconnected");
        setStatusMessage(payload.message || "");
      }
    } finally {
      setTesting(false);
    }
  }

  if (loading) {
    return <div className="p-4 text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Loading WhatsApp Config...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium">Connection Status</label>
          <div className="mt-1 flex items-center gap-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${connectionStatus === "connected" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
              {connectionStatus === "connected" ? "Connected" : "Disconnected"}
            </span>
            {statusMessage && <span className="text-xs text-muted-foreground">{statusMessage}</span>}
            <button onClick={handleTest} disabled={testing} className="text-xs border rounded px-2 py-1 bg-secondary text-secondary-foreground">
              {testing ? "Checking..." : "Test Connection"}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Phone Number ID</label>
          <input
            value={phoneNumberId}
            onChange={(e) => setPhoneNumberId(e.target.value)}
            placeholder="e.g. 104394859039"
            disabled={!canEditSettings}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">WhatsApp Business Account ID</label>
          <input
            value={wabaId}
            onChange={(e) => setWabaId(e.target.value)}
            placeholder="e.g. 102394859039"
            disabled={!canEditSettings}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">System User Access Token</label>
          <input
            type="password"
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
            placeholder="EAAB..."
            disabled={!canEditSettings}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Webhook Verify Token</label>
          <input
            type="password"
            value={verifyToken}
            onChange={(e) => setVerifyToken(e.target.value)}
            placeholder="A secure random string"
            disabled={!canEditSettings}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex items-center gap-2">
            <button
              onClick={async () => {
                if (!canEditSettings) return;
                const next = !mirrorMedia;
                setMirrorMedia(next);
                await fetch("/api/v1/whatsapp/config", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ mirror_inbound_media: next })
                });
              }}
              className={`w-11 h-6 rounded-full flex items-center transition-colors ${
                mirrorMedia ? "bg-black" : "bg-gray-200"
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${mirrorMedia ? "translate-x-5" : "translate-x-1"}`} />
            </button>
            <label htmlFor="mirrorMedia" className="text-sm">Mirror Inbound Media</label>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleSave}
            disabled={saving || !canEditSettings}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            {saving ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
            ) : (
              <><Save className="h-4 w-4" /> Save Configuration</>
            )}
          </button>

          {saved && <span className="flex items-center gap-1 text-sm text-green-600"><Check className="h-4 w-4" /> Settings saved</span>}
          {error && <span className="text-sm text-red-600">{error}</span>}
        </div>
      </div>
    </div>
  );
}
