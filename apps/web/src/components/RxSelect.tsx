import React from "react";
import { RX_DOSES, RX_FREQS, RX_INSTR } from "@/components/rxOptions";

export { RX_DOSES, RX_FREQS, RX_INSTR };

export function RxSelect({ val, opts, onCh }: { val: string; opts: string[]; onCh: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <select value={val} onChange={onCh} className="rounded-xl border px-2 py-2 text-xs dark:bg-slate-800">
      {opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}

