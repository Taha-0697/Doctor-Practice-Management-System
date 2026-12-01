import React from "react";
import { Button, Card, SearchSelect, TimeSlotPicker } from "@dpms/ui";
import { BookingFeeInputs, type FeeOpts } from "./BookingFeeInputs";

const SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "17:00", "17:30"];
type Patient = { id: string; name: string; mobile: string };
type Props = {
  query: string;
  onQueryChange: (v: string) => void;
  patients: Patient[];
  patientId: string;
  onSelectPatient: (p: Patient) => void;
  slot: string;
  onSelectSlot: (s: string) => void;
  bookedCount: number;
  fee: FeeOpts;
  onFee: (f: FeeOpts) => void;
  onBook: () => void;
};

export function AppointmentBookingCard(p: Props) {
  return (
    <Card title="Book Appointment" className="space-y-4">
      <SearchSelect
        query={p.query}
        onQueryChange={p.onQueryChange}
        items={p.patients}
        renderLabel={(x) => `${x.name} (${x.mobile})`}
        onSelect={p.onSelectPatient}
        placeholder="Search patient by name, NIC, or mobile..."
      />
      <TimeSlotPicker
        slots={SLOTS}
        selected={p.slot}
        onSelect={p.onSelectSlot}
        bookedCount={p.bookedCount}
        dailyMax={20}
      />
      <BookingFeeInputs fee={p.fee} onFee={p.onFee} />
      <Button onClick={p.onBook} disabled={!p.patientId}>
        Book Appointment
      </Button>
    </Card>
  );
}
