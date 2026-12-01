"use client";
import { useState } from "react";
import {
  useAppointments,
  useBookAppointment,
  useHospitals,
  usePatientsSearch,
} from "@dpms/api-client";

export function useAppointmentBooking() {
  const [query, setQuery] = useState("");
  const [patientId, setPatientId] = useState("");
  const [slot, setSlot] = useState("09:00");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { data: hospitals = [] } = useHospitals();
  const { data: patients = [] } = usePatientsSearch(query);
  const { data: appts = [] } = useAppointments();
  const book = useBookAppointment();

  async function submitBooking(confirmExtra: boolean) {
    const hospitalId = String(hospitals[0]?.id ?? "");
    const startsAt = `${new Date().toISOString().slice(0, 10)}T${slot}:00.000Z`;
    const res = await book.mutateAsync({
      hospitalId,
      patientId,
      startsAt,
      confirmExtra,
      discountAmount: 0,
    });
    setConfirmOpen(Boolean(res.requiresExtraConfirmation));
  }

  return {
    query,
    setQuery,
    patientId,
    setPatientId,
    slot,
    setSlot,
    confirmOpen,
    setConfirmOpen,
    patients: patients as Array<{ id: string; name: string; mobile: string }>,
    appts: appts as Array<Record<string, unknown>>,
    submitBooking,
  };
}
