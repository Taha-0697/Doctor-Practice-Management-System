"use client";
import React, { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { DoctorProfileCard } from "@/components/DoctorProfileCard";
import { Button, Card } from "@dpms/ui";
import { en, ur } from "@dpms/config";
import { useRole } from "@/hooks/useRole";

export default function SettingsPage() {
  const role = useRole();
  const [lang, setLang] = useState<"en" | "ur">("en");
  const t = lang === "ur" ? ur : en;

  return (
    <AppShell>
      <div dir={lang === "ur" ? "rtl" : "ltr"} className="space-y-6">
        <h1 className="text-2xl font-bold">{t.settings}</h1>
        <DoctorProfileCard enabled={role === "doctor"} />
        <Card title="Language & Localization">
          <p className="mb-4 text-sm text-slate-600">
            Active Currency: PKR (Rs) · RTL layout supported for Urdu
          </p>
          <div className="flex gap-2">
            <Button
              variant={lang === "en" ? "primary" : "secondary"}
              onClick={() => setLang("en")}
            >
              English
            </Button>
            <Button
              variant={lang === "ur" ? "primary" : "secondary"}
              onClick={() => setLang("ur")}
            >
              اردو (Urdu)
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
