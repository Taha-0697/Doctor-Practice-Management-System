import { useState } from "react";
import type { MedOption } from "@/components/MedicineSearchCard";
import type { PrescriptionItem } from "@/components/PrescriptionPreview";

export function usePrescriptionState() {
  const [medQuery, setMedQuery] = useState("");
  const [items, setItems] = useState<PrescriptionItem[]>([]);
  const [notes, setNotes] = useState("");

  function addMed(m: MedOption) {
    setItems((p) => [
      ...p,
      {
        ...m,
        dose: "1 Tablet",
        frequency: "2 times/day (BD)",
        everyHours: "12",
        days: "5",
        instructions: "After meal",
      },
    ]);
    setMedQuery("");
  }

  function updateItem(idx: number, next: PrescriptionItem) {
    setItems((p) => p.map((x, i) => (i === idx ? next : x)));
  }

  return { medQuery, setMedQuery, items, addMed, updateItem, notes, setNotes };
}
