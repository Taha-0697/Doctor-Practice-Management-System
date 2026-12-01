import React from "react";
import { Input } from "@dpms/ui";
import { PROMOS, type FeeOpts } from "@/hooks/bookingFee";
export type { FeeOpts };

export function BookingFeeInputs({ fee, onFee }: { fee: FeeOpts; onFee: (f: FeeOpts) => void }) {
  const set = (k: keyof FeeOpts) => (v: string) => onFee({ ...fee, [k]: v });
  return (
    <div className="grid grid-cols-3 gap-2">
      <Input label="Fee (PKR)" type="number" placeholder="Default" value={fee.feePkr} onChange={(e) => set("feePkr")(e.target.value)} />
      <Input label="Discount (PKR)" type="number" value={fee.discPkr} onChange={(e) => set("discPkr")(e.target.value)} />
      <label className="flex flex-col gap-1 text-xs font-medium">
        Promo %
        <select value={fee.promo} onChange={(e) => set("promo")(e.target.value)} className="rounded-xl border px-2 py-2 text-sm dark:bg-slate-800">
          {PROMOS.map((p) => <option key={p} value={String(p)}>{p === 100 ? "100% Free" : `${p}%`}</option>)}
        </select>
      </label>
    </div>
  );
}
