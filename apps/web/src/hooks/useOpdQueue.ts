"use client";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";
import {
  completeOpdVisit,
  EMPTY_SOAP,
  type OpdAppt,
  type SoapForm,
} from "./opdActions";
import { useRxItems } from "./useRxItems";
export type { OpdAppt, SoapForm };

export function useOpdQueue() {
  const qc = useQueryClient();
  const rx = useRxItems();
  const [selectedId, setSelectedId] = useState("");
  const [soap, setSoap] = useState<SoapForm>(EMPTY_SOAP);
  const [msg, setMsg] = useState("");
  const { data = [] } = useQuery({
    queryKey: ["appointments"],
    queryFn: () => apiFetch<OpdAppt[]>("/api/appointments"),
  });
  const queue = data.filter(
    (a) => a.status !== "completed" && a.status !== "cancelled",
  );
  const current = queue.find((a) => a.id === selectedId) ?? queue[0];

  async function completeVisit() {
    if (!current || !soap.diagnosis.trim()) return;
    await completeOpdVisit(current.id, current.patientId, soap, rx.items);
    setSoap(EMPTY_SOAP);
    rx.clearItems();
    setSelectedId("");
    setMsg(`Completed #${current.queueNo} - next patient`);
    qc.invalidateQueries({ queryKey: ["appointments"] });
  }
  return {
    queue,
    current,
    setSelectedId,
    soap,
    setSoap,
    rx,
    msg,
    completeVisit,
  };
}
