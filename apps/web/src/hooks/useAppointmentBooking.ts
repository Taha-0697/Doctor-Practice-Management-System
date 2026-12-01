"use client";
import { useEffect, useState } from "react";
import {
  useAppointments,
  useBookAppointment,
  useHospitals,
  usePatientsSearch,
} from "@dpms/api-client";
import {
  buildBookingBody,
  INIT_BOOK,
  INIT_FEE,
  readBookingPatient,
  type FeeOpts,
} from "./bookingFee";

export function useAppointmentBooking() {
  const [s, setS] = useState(INIT_BOOK);
  const [feeOpts, setFeeOpts] = useState<FeeOpts>(INIT_FEE);
  const { data: hospitals = [] } = useHospitals();
  const { data: patients = [] } = usePatientsSearch(s.query);
  const { data: appts = [] } = useAppointments();
  const book = useBookAppointment();
  const set =
    <K extends keyof typeof s>(k: K) =>
    (v: (typeof s)[K]) =>
      setS((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    const r = readBookingPatient();
    if (r.pid) setS((p) => ({ ...p, patientId: r.pid, query: r.name }));
  }, []);

  const submitBooking = async (extra: boolean) => {
    const res = await book.mutateAsync(
      buildBookingBody(hospitals, s, feeOpts, extra),
    );
    set("confirmOpen")(Boolean(res.requiresExtraConfirmation));
  };
  return {
    s,
    set,
    feeOpts,
    setFeeOpts,
    submitBooking,
    patients: patients as never[],
    appts: appts as never[],
  };
}
