import { useState } from "react";
import type { MedOption } from "@/components/MedicineSearchCard";
import type { PrescriptionItem } from "@/components/PrescriptionPreview";
import { RX_DEF } from "./saveRx";

export function useRxItems() {
  const [medQuery, setMedQuery] = useState("");
  const [items, setItems] = useState<PrescriptionItem[]>([]);
  const addMed = (m: MedOption) => {
    setItems((p) => [...p, { ...m, ...RX_DEF }]);
    setMedQuery("");
  };
  const updateItem = (i: number, n: PrescriptionItem) =>
    setItems((p) => p.map((x, idx) => (idx === i ? n : x)));
  const clearItems = () => setItems([]);
  return { medQuery, setMedQuery, items, addMed, updateItem, clearItems };
}
