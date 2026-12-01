import React from "react";
import { Button, Card, SearchSelect, TimeSlotPicker } from "@dpms/ui";

const SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "17:00", "17:30"];
type Patient = { id: string; name: string; mobile: string };

export function AppointmentBookingCard(props: {
  query: string;
  onQueryChange: (v: string) => void;
  patients: Patient[];
  patientId: string;
  onSelectPatient: (p: Patient) => void;
  slot: string;
  onSelectSlot: (s: string) => void;
  bookedCount: number;
  onBook: () => void;
}) {
  return (
    <Card title="Book Appointment" className="space-y-4">
      <SearchSelect
        query={props.query}
        onQueryChange={props.onQueryChange}
        items={props.patients}
        renderLabel={(p) => `${p.name} (${p.mobile})`}
        onSelect={props.onSelectPatient}
        placeholder="Search patient by name, NIC, or mobile..."
      />
      <TimeSlotPicker
        slots={SLOTS}
        selected={props.slot}
        onSelect={props.onSelectSlot}
        bookedCount={props.bookedCount}
        dailyMax={20}
      />
      <Button onClick={props.onBook} disabled={!props.patientId}>
        Book Appointment
      </Button>
    </Card>
  );
}
