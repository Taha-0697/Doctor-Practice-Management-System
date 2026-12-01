"use client";
import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Card, Input } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

export function AddVideoCard() {
  const qc = useQueryClient();
  const [f, setF] = useState({ title: "", videoUrl: "", tag: "awareness", platform: "youtube" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/api/videos", {
      method: "POST",
      body: JSON.stringify({ title: f.title, videoUrl: f.videoUrl, tags: [f.tag], status: "draft", sharePlatforms: [f.platform] }),
    });
    setF({ title: "", videoUrl: "", tag: "awareness", platform: "youtube" });
    qc.invalidateQueries({ queryKey: ["videos"] });
  }
  return (
    <Card title="Add Tutorial / Awareness Video">
      <form onSubmit={submit} className="grid gap-2.5 sm:grid-cols-4">
        <Input placeholder="Video Title" value={f.title} onChange={set("title")} required />
        <Input placeholder="Video / Social Link (https://...)" value={f.videoUrl} onChange={set("videoUrl")} required />
        <select value={f.platform} onChange={set("platform")} className="rounded-xl border px-3 py-2 text-sm dark:bg-slate-800">
          <option value="youtube">YouTube</option><option value="facebook">Facebook</option>
          <option value="instagram">Instagram</option><option value="tiktok">TikTok</option>
        </select>
        <Button type="submit">Upload Draft</Button>
      </form>
    </Card>
  );
}

