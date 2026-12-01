"use client";
import React, { useState } from "react";
import { Button, Input } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";
import { HospitalSelect } from "./HospitalSelect";

type Props = { assistant: { id: string; name: string }; onDone: () => void };

export function PendingAssistantCard({ assistant, onDone }: Props) {
  const [hospitalId, setHospitalId] = useState("");
  const [payType, setPayType] = useState("fixed");
  const [pkr, setPkr] = useState("25000");

  async function approve() {
    const body = {
      payType,
      payAmount: Number(pkr || 0) * 100,
      hospitalIds: hospitalId ? [hospitalId] : [],
    };
    await apiFetch(`/api/assistants/${assistant.id}/approve`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
    onDone();
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 dark:bg-amber-950/30">
      <span className="text-sm font-medium">{assistant.name}</span>
      <HospitalSelect value={hospitalId} onChange={setHospitalId} />
      <select
        value={payType}
        onChange={(e) => setPayType(e.target.value)}
        className="rounded-lg border px-2 py-1 text-sm dark:bg-slate-800"
      >
        <option value="fixed">Fixed</option>
        <option value="per_appointment">Per Appt</option>
        <option value="both">Both</option>
      </select>
      <Input
        type="number"
        value={pkr}
        onChange={(e) => setPkr(e.target.value)}
        className="w-24"
      />
      <Button onClick={approve}>Approve</Button>
    </div>
  );
}
