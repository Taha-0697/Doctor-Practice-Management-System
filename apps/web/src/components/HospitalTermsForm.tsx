"use client";
import React from "react";
import { Button, Card, Input } from "@dpms/ui";
import { HOSPITAL_SPLITS, useHospitalTerms } from "@/hooks/useHospitalTerms";

const Sel = ({ val, onCh, children }: { val: string; onCh: (e: React.ChangeEvent<HTMLSelectElement>) => void; children: React.ReactNode }) => (
  <select value={val} onChange={onCh} className="rounded-xl border px-3 py-2 text-sm dark:bg-slate-800">{children}</select>
);

export function HospitalTermsForm({ hospitals }: { hospitals: Array<Record<string, unknown>> }) {
  const { f, set, saved, save } = useHospitalTerms(hospitals);
  const hid = f.hospitalId || String(hospitals[0]?.id ?? "");

  return (
    <Card title="Hospital Fee, Share Arrangement & Daily Max">
      <form onSubmit={save} className="grid items-end gap-2.5 md:grid-cols-5">
        <Sel val={hid} onCh={set("hospitalId")}>{hospitals.map((h) => <option key={String(h.id)} value={String(h.id)}>{String(h.name)}</option>)}</Sel>
        <Input label="Fee (PKR)" type="number" value={f.fee} onChange={set("fee")} />
        <Sel val={f.splitType} onCh={set("splitType")}>{HOSPITAL_SPLITS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</Sel>
        <Input label={f.splitType === "percentage" ? "Hospital %" : "Amount (PKR)"} type="number" value={f.split} onChange={set("split")} />
        <div className="flex items-end gap-2"><Input label="Max" type="number" value={f.max} onChange={set("max")} /><Button type="submit">Save</Button></div>
      </form>
      {saved && <p className="mt-2 text-xs font-medium text-emerald-600">{saved}</p>}
    </Card>
  );
}
