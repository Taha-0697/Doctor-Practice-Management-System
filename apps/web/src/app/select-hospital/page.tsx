"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useHospitals, useSelectHospital } from "@dpms/api-client";
import { saveHospitalChoice } from "@/hooks/sessionStorage";
import { Card } from "@dpms/ui";
import { en } from "@dpms/config";

export default function SelectHospitalPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const { data: hospitals = [] } = useHospitals();
  const select = useSelectHospital();

  async function choose(id: string, name: string) {
    saveHospitalChoice(id, name);
    await select.mutateAsync(id);
    qc.invalidateQueries();
    router.push("/dashboard");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        {en.selectHospital}
      </h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {hospitals.map((h) => (
          <Card
            key={String(h.id)}
            className="cursor-pointer hover:border-teal-600"
          >
            <button
              onClick={() => choose(String(h.id), String(h.name))}
              className="w-full text-left"
            >
              <p className="font-semibold text-slate-900">{String(h.name)}</p>
              <p className="text-xs text-slate-500">{String(h.city)}</p>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
