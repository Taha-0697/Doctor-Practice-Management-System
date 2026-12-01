"use client";
import React, { useState } from "react";
import { Button, Card, Input } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

export function PendingAssistantCard({ assistant, onApproved }: { assistant: Record<string, unknown>; onApproved: () => void }) {
  const [payType, setPayType] = useState("fixed");
  const [salaryPkr, setSalaryPkr] = useState("25000");

  async function approve() {
    const body = { payType, payAmount: Number(salaryPkr || 0) * 100, hospitalIds: [] };
    await apiFetch(`/api/assistants/${assistant.id}/approve`, { method: "PATCH", body: JSON.stringify(body) });
    onApproved();
  }

  return (
    <Card title={`Pending Approval: ${String(assistant.name)}`}>
      <div className="grid items-end gap-3 md:grid-cols-3">
        <select value={payType} onChange={(e) => setPayType(e.target.value)} className="rounded-xl border px-3 py-2.5 text-sm dark:bg-slate-800">
          <option value="fixed">Fixed Monthly</option>
          <option value="per_appointment">Per Appointment</option>
          <option value="both">Both</option>
        </select>
        <Input label="Salary / Rate (PKR)" type="number" value={salaryPkr} onChange={(e) => setSalaryPkr(e.target.value)} />
        <Button onClick={approve}>Approve & Set Salary</Button>
      </div>
    </Card>
  );
}
