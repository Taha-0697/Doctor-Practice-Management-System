"use client";
import React from "react";
import { Card, Input } from "@dpms/ui";
import type { PrescriptionItem } from "@/components/PrescriptionPreview";
import { RX_DOSES, RX_FREQS, RX_INSTR, RxSelect } from "@/components/RxSelect";

export function PrescriptionItemEditor({ item, onChange }: { item: PrescriptionItem; onChange: (n: PrescriptionItem) => void }) {
  const set = (k: keyof PrescriptionItem) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange({ ...item, [k]: e.target.value });
  return (
    <Card title={`${item.brandName} Dosage`} className="no-print">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
        <RxSelect val={item.dose} opts={RX_DOSES} onCh={set("dose")} />
        <RxSelect val={item.frequency} opts={RX_FREQS} onCh={set("frequency")} />
        <Input label="Every (hrs)" type="number" value={item.everyHours} onChange={set("everyHours")} />
        <Input label="Days" type="number" value={item.days} onChange={set("days")} />
        <RxSelect val={item.instructions} opts={RX_INSTR} onCh={set("instructions")} />
      </div>
    </Card>
  );
}
