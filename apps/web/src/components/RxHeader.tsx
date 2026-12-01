"use client";
import React from "react";
import { Button } from "@dpms/ui";

export function RxHeader({
  onSave,
  msg,
  err,
}: {
  onSave: () => void;
  msg: string;
  err: string;
}) {
  return (
    <>
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Prescription Writer</h1>
        <div className="flex gap-2">
          <Button onClick={onSave}>Save & Allocate</Button>
          <Button onClick={() => window.print()}>Print / Save PDF</Button>
        </div>
      </div>
      {msg && <p className="mb-3 text-sm text-emerald-600">{msg}</p>}
      {err && <p className="mb-3 text-sm text-red-600">{err}</p>}
    </>
  );
}
