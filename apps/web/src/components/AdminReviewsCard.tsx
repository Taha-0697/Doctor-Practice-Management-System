"use client";
import React from "react";
import { Badge, Card } from "@dpms/ui";
import { ReviewForm } from "@/components/ReviewForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

type Review = { id: string; doctorName: string; authorName: string; rating: number; comment: string };

export function AdminReviewsCard({ reviews, doctors }: { reviews: Review[]; doctors: Array<{ id: string; fullName: string }> }) {
  const qc = useQueryClient();
  const add = useMutation({
    mutationFn: (b: Record<string, unknown>) => apiFetch("/api/reviews", { method: "POST", body: JSON.stringify(b) }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["reviews"] }); qc.invalidateQueries({ queryKey: ["admin-stats"] }); },
  });
  return (
    <Card title="Doctor & System Reviews">
      <ReviewForm doctors={doctors} onAdd={(b) => add.mutateAsync(b)} />
      <div className="space-y-2 text-sm">
        {reviews.map((r) => (
          <div key={r.id} className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
            <div><span className="font-semibold">Dr. {r.doctorName}</span> — {r.comment} <span className="text-xs text-slate-400">({r.authorName})</span></div>
            <Badge tone="success">{r.rating} ★</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
