"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useHospitals, useSelectHospital, configureApiClient } from "@dpms/api-client";
import { Card } from "@dpms/ui";
import { en } from "@dpms/config";

export default function SelectHospitalPage() {
  const router = useRouter();
  const { data: hospitals = [] } = useHospitals();
  const select = useSelectHospital();

  async function choose(id: string) {
    configureApiClient({ hospitalId: id });
    await select.mutateAsync(id);
    router.push("/dashboard");
  }

  return (
    <div className="mx-auto max-w-2xl py-12 px-4">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">{en.selectHospital}</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {hospitals.map((h) => (
          <Card key={String(h.id)} className="cursor-pointer hover:border-teal-600">
            <button onClick={() => choose(String(h.id))} className="w-full text-left">
              <p className="font-semibold text-slate-900">{String(h.name)}</p>
              <p className="text-xs text-slate-500">{String(h.city)}</p>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

