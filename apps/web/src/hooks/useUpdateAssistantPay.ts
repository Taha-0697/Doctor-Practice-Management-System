"use client";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export function useUpdateAssistantPay(rows: Array<Record<string, unknown>>) {
  const qc = useQueryClient();
  const [f, setF] = useState({ id: "", hospitalId: "", payType: "fixed", pkr: "25000", msg: "" });
  const targetId = f.id || String(rows[0]?.id ?? "");
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  async function run(path: string, method: string, body: unknown, msg: string) {
    if (!targetId) return;
    await apiFetch(path, { method, body: JSON.stringify(body) });
    set("msg")(msg);
    qc.invalidateQueries({ queryKey: ["assistants"] });
  }
  const amt = Number(f.pkr || 0) * 100;
  const save = () => run(`/api/assistants/${targetId}`, "PATCH", { payType: f.payType, payAmount: amt, ...(f.hospitalId ? { hospitalId: f.hospitalId } : {}) }, "Updated");
  const paySalary = () => run(`/api/assistants/${targetId}/pay`, "POST", { amount: amt, period: new Date().toISOString().slice(0, 7) }, "Paid");
  return { targetId, f, set, save, paySalary };
}
