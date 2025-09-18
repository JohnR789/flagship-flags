"use client";

import { useState } from "react";

export default function PublishButton({ environmentId }: { environmentId: string }) {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const publish = async () => {
    try {
      setLoading(true);
      setStatus(null);
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ environmentId })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "publish_failed");
      setStatus(`Published ✓ (version ${json.version})`);
    } catch (e: any) {
      setStatus(`Error: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={publish}
        disabled={loading}
        className="rounded bg-black text-white px-3 py-1.5 disabled:opacity-60"
      >
        {loading ? "Publishing..." : "Publish snapshot"}
      </button>
      {status && <span className="text-sm text-gray-600">{status}</span>}
    </div>
  );
}
