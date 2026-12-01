"use client";
import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { AddVideoCard } from "@/components/AddVideoCard";
import { videoCols } from "@/components/videoCols";
import { Card, DataTable } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

export default function VideosPage() {
  const qc = useQueryClient();
  const { data: videos = [] } = useQuery({
    queryKey: ["videos"],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>("/api/videos"),
  });
  const publish = async (id: string) => {
    await apiFetch(`/api/videos/${id}/publish`, {
      method: "PATCH",
      body: JSON.stringify({ platforms: ["youtube", "facebook", "instagram"] }),
    });
    qc.invalidateQueries({ queryKey: ["videos"] });
  };
  return (
    <AppShell>
      <h1 className="mb-4 text-2xl font-bold">
        Videos, Tutorials & Public Awareness
      </h1>
      <div className="space-y-4">
        <AddVideoCard />
        <Card title="Video Library">
          <DataTable columns={videoCols(publish)} rows={videos} />
        </Card>
      </div>
    </AppShell>
  );
}
