import { useEffect, useState } from "react";
import { readRxParams, saveRxToApi } from "./saveRx";
import { useRxItems } from "./useRxItems";

export function usePrescriptionState() {
  const med = useRxItems();
  const [notes, setNotes] = useState("");
  const [target, setTarget] = useState({ id: "", label: "", apptId: "" });
  const [status, setStatus] = useState({ msg: "", err: "" });

  useEffect(() => {
    const r = readRxParams();
    if (r.patientId || r.label) setTarget({ id: r.patientId, label: r.label, apptId: r.appointmentId });
  }, []);

  const setPatient = (id: string, label: string) => setTarget((t) => ({ ...t, id, label }));
  const savePrescription = async (overrideAllergy = false) => {
    if (!target.id || !med.items.length) return setStatus({ msg: "", err: "Select a patient and medicine." });
    try {
      await saveRxToApi({ patientId: target.id, appointmentId: target.apptId, notes, items: med.items, overrideAllergy });
      setStatus({ msg: "Prescription saved & allocated.", err: "" });
    } catch (e) {
      setStatus({ msg: "", err: e instanceof Error ? e.message : "Failed" });
    }
  };
  return { ...med, notes, setNotes, patientLabel: target.label, setPatient, ...status, savePrescription };
}
