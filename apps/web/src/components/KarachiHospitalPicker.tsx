"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, SearchSelect } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

type DirItem = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
};

export function KarachiHospitalPicker({
  onPick,
}: {
  onPick: (v: Record<string, string>) => Promise<void>;
}) {
  const [q, setQ] = useState("");
  const { data: dir = [] } = useQuery({
    queryKey: ["dir-hospitals", q],
    queryFn: () =>
      apiFetch<DirItem[]>(
        `/api/directory/hospitals?q=${encodeURIComponent(q)}`,
      ),
  });

  return (
    <Card title="Quick Pick (Karachi Directory)">
      <SearchSelect
        query={q}
        onQueryChange={setQ}
        items={q ? dir : dir.slice(0, 8)}
        renderLabel={(h) => `${h.name} (${h.area})`}
        onSelect={(h) =>
          onPick({
            name: h.name,
            address: h.address,
            city: "Karachi",
            phone: h.phone,
          })
        }
        placeholder="Search 48+ Karachi hospitals..."
      />
    </Card>
  );
}
