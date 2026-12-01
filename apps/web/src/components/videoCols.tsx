import React from "react";
import { Badge } from "@dpms/ui";

export const videoCols = (onPub: (id: string) => void) => [
  { key: "title", label: "Title" },
  {
    key: "status",
    label: "Visibility",
    render: (r: Record<string, unknown>) => <Badge>{String(r.status)}</Badge>,
  },
  { key: "videoUrl", label: "Link" },
  {
    key: "id",
    label: "Social",
    render: (r: Record<string, unknown>) => (
      <button
        type="button"
        onClick={() => onPub(String(r.id))}
        className="text-xs font-medium text-teal-700 underline"
      >
        Approve & Publish
      </button>
    ),
  },
];
