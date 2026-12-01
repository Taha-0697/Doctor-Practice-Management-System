import { useState } from "react";
import type { DirItem } from "@/hooks/useDirectoryQuery";

export function useDoctorHospPicker(
  setField: (k: never, v: string) => void,
  onAddMore?: () => void,
) {
  const [q, setQ] = useState("");
  const pick = (h: DirItem) => {
    setQ(h.name);
    setField("hospitalName" as never, h.name);
    setField("hospitalArea" as never, h.area);
  };
  const onQuery = (v: string) => {
    setQ(v);
    setField("hospitalName" as never, v);
  };
  const add = () => {
    onAddMore?.();
    setQ("");
  };
  return { q, pick, onQuery, add };
}
