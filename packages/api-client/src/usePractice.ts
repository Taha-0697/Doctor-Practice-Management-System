import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "./fetcher";

export function useHospitals() {
  return useQuery({
    queryKey: ["hospitals"],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>("/api/hospitals"),
  });
}

export function usePatientsSearch(q: string) {
  return useQuery({
    queryKey: ["patients", q],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>(`/api/patients/search?q=${encodeURIComponent(q)}`),
    enabled: q.trim().length > 0,
  });
}

export function useMedicinesSearch(q: string) {
  return useQuery({
    queryKey: ["medicines", q],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>(`/api/medicines/search?q=${encodeURIComponent(q)}`),
    enabled: q.trim().length > 0,
  });
}

export function useEarningsSummary(hospitalId?: string) {
  const qs = hospitalId ? `?hospitalId=${hospitalId}` : "";
  return useQuery({
    queryKey: ["earnings", hospitalId],
    queryFn: () => apiFetch<Record<string, number>>(`/api/earnings/summary${qs}`),
  });
}

export function useSelectHospital() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (hospitalId: string) =>
      apiFetch("/api/context/hospital", { method: "POST", body: JSON.stringify({ hospitalId }) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["context"] }),
  });
}

