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
          query={b.s.query}
          onQueryChange={b.set("query")}
          patients={b.patients}
          patientId={b.s.patientId}
          onSelectPatient={(p) => {
            b.set("patientId")(p.id);
            b.set("query")(p.name);
          }}
          slot={b.s.slot}
          onSelectSlot={b.set("slot")}
          bookedCount={b.appts.length}
          fee={b.feeOpts}
          onFee={b.setFeeOpts}
          onBook={() => b.submitBooking(false)}
        />
        <AppointmentQueueCard rows={b.appts} />
      </div>
      <ConfirmDialog
        open={b.s.confirmOpen}
        message={en.limitReached}
        onConfirm={() => b.submitBooking(true)}
        onCancel={() => b.set("confirmOpen")(false)}
      />
    </AppShell>
  );
}
