"use client";

import { useEffect, useState, useCallback } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { SettingsPanelHead } from "./settings-panel-head";

export function TemplateManager({
  workspaceId,
  canEditSettings,
}: {
  workspaceId: string;
  canEditSettings: boolean;
}) {
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [templates, setTemplates] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("message_templates")
        .select("*")
        .eq("workspace_id", workspaceId)
        .order("name", { ascending: true });
        
      if (error) throw error;
      setTemplates(data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load templates");
    } finally {
      setLoading(false);
    }
  }, [supabase, workspaceId]);

  useEffect(() => {
    if (workspaceId) {
      fetchTemplates();
    }
  }, [workspaceId, fetchTemplates]);

  async function handleSync() {
    try {
      setSyncing(true);
      setError(null);
      
      const res = await fetch("/api/v1/whatsapp/templates/sync", {
        method: "POST",
      });
      
      if (!res.ok) {
        throw new Error("Failed to sync templates");
      }
      
      await fetchTemplates();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sync error");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">WhatsApp Templates</h3>
        <button
          onClick={handleSync}
          disabled={syncing}
          className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? "Syncing..." : "Sync from Meta"}
        </button>
      </div>
      
      {error && <div className="text-sm text-red-600">{error}</div>}
      
      {loading ? (
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : templates.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          No templates found. Create templates in your WhatsApp Business Manager and click Sync.
        </div>
      ) : (
        <div className="rounded-md border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="p-3 text-left font-medium text-muted-foreground">Name</th>
                <th className="p-3 text-left font-medium text-muted-foreground">Category</th>
                <th className="p-3 text-left font-medium text-muted-foreground">Language</th>
                <th className="p-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {templates.map((tpl) => (
                <tr key={tpl.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="p-3 font-medium">{tpl.name}</td>
                  <td className="p-3">{tpl.category}</td>
                  <td className="p-3">{tpl.language || 'en'}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      tpl.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                      tpl.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {tpl.status || 'UNKNOWN'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
