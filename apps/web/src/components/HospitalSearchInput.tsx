"use client";
import React from "react";
import { SearchSelect } from "@dpms/ui";
import { useDirectoryQuery, type DirItem } from "@/hooks/useDirectoryQuery";

export function HospitalSearchInput({
  q,
  setQ,
  onPick,
}: {
  q: string;
  setQ: (v: string) => void;
  onPick: (h: DirItem) => void;
}) {
  const dirs = useDirectoryQuery(q);
  return (
    <SearchSelect
      query={q}
      onQueryChange={setQ}
      items={dirs}
      renderLabel={(h) => `${h.name} — ${h.area}`}
      onSelect={onPick}
      placeholder="Search Karachi hospitals..."
    />
  );
}
