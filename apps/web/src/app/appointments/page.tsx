"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { AppointmentBookingCard } from "@/components/AppointmentBookingCard";
import { AppointmentQueueCard } from "@/components/AppointmentQueueCard";
import { useAppointmentBooking } from "@/hooks/useAppointmentBooking";
import { ConfirmDialog } from "@dpms/ui";
import { en } from "@dpms/config";

export default function AppointmentsPage() {
  const b = useAppointmentBooking();
  return (
    <AppShell>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Appointments</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <AppointmentBookingCard
          query={b.query}
          onQueryChange={b.setQuery}
          patients={b.patients}
          patientId={b.patientId}
          onSelectPatient={(p) => {
            b.setPatientId(p.id);
            b.setQuery(p.name);
          }}
          slot={b.slot}
          onSelectSlot={b.setSlot}
          bookedCount={b.appts.length}
          onBook={() => b.submitBooking(false)}
        />
        <AppointmentQueueCard rows={b.appts} />
      </div>
      <ConfirmDialog
        open={b.confirmOpen}
        message={en.limitReached}
        onConfirm={() => b.submitBooking(true)}
        onCancel={() => b.setConfirmOpen(false)}
      />
    </AppShell>
  );
}
