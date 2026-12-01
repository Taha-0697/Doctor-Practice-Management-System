"use client";
import React from "react";
import { Button, Card, Input, SearchSelect } from "@dpms/ui";
import { useAdmitForm } from "@/hooks/useAdmitForm";

export function CareAreaAdmitCard({ area }: { area: string }) {
  const { f, set, patients, admit, pick } = useAdmitForm(area);
  return (
    <Card title={`Admit Patient to ${area.toUpperCase()}`} className="mb-4">
      <form onSubmit={admit} className="grid gap-2.5 sm:grid-cols-5">
        <SearchSelect
          query={f.q}
          onQueryChange={set("q")}
          items={patients}
          renderLabel={(x) => `${x.name} (${x.mobile})`}
          onSelect={(x) => pick(x.id, x.name)}
          placeholder="Retrieve patient..."
        />
        <Input
          placeholder="Bed / Room"
          value={f.bed}
          onChange={(e) => set("bed")(e.target.value)}
        />
        <Input
          placeholder="Triage"
          value={f.triage}
          onChange={(e) => set("triage")(e.target.value)}
        />
        <Input
          placeholder="Reason & Treatment"
          value={f.dx}
          onChange={(e) => set("dx")(e.target.value)}
          required
        />
        <Button type="submit" disabled={!f.pid}>
          Admit Patient
        </Button>
      </form>
    </Card>
  );
}
