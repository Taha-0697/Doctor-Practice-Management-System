"use client";
import React from "react";
import { Input } from "@dpms/ui";
import type { SoapForm } from "@/hooks/useOpdQueue";

export function OpdVitalsRow({ soap, set }: { soap: SoapForm; set: (k: keyof SoapForm) => (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <Input placeholder="O — BP (120/80)" value={soap.bp} onChange={set("bp")} />
      <Input placeholder="Temp (98.6F)" value={soap.temp} onChange={set("temp")} />
      <Input placeholder="Pulse (72)" value={soap.pulse} onChange={set("pulse")} />
      <Input placeholder="Weight (kg)" value={soap.weight} onChange={set("weight")} />
    </div>
  );
}
