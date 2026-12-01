"use client";
import React from "react";
import { Badge } from "@dpms/ui";

export function HospitalBoxHeader({ count }: { count: number }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-xs font-semibold">Practice Hospitals</p>
      {count > 0 && <Badge tone="success">+{count} added</Badge>}
    </div>
  );
}

