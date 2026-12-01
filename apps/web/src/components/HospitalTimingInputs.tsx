"use client";
import React from "react";
import { Input } from "@dpms/ui";

export function HospitalTimingInputs({
  form,
  setField,
}: {
  form: Record<string, string>;
  setField: (k: never, v: string) => void;
}) {
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setField(k as never, e.target.value);
  return (
    <div className="grid grid-cols-2 gap-2">
      <Input
        label="Fee (PKR)"
        type="number"
        value={form.fee}
        onChange={set("fee")}
      />
      <Input
        label="Daily Max"
        type="number"
        value={form.dailyMax}
        onChange={set("dailyMax")}
      />
      <Input
        label="Start Time"
        type="time"
        value={form.startTime}
        onChange={set("startTime")}
      />
      <Input
        label="End Time"
        type="time"
        value={form.endTime}
        onChange={set("endTime")}
      />
    </div>
  );
}
