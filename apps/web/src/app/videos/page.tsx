"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { Badge, Card, DataTable } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

export default function VideosPage() {
  const { data: videos = [] } = useQuery({
    queryKey: ["videos"],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>("/api/videos"),
  });

  return (
    <AppShell>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Public Awareness Videos</h1>
      <Card title="Video Library (Drafts & Doctor-Approved Shares)">
        <DataTable
          columns={[
            { key: "title", label: "Title" },
            { key: "status", label: "Visibility", render: (r) => <Badge>{String(r.status)}</Badge> },
            { key: "videoUrl", label: "Stream URL" },
          ]}
          rows={videos}
        />
      </Card>
    </AppShell>
  );
}

