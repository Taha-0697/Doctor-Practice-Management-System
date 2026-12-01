"use client";
import React from "react";
import type { DocProfile } from "@/hooks/useDoctorProfile";

const UPLOADS: Array<["letterheadUrl" | "rxTemplateUrl", string]> = [
  ["letterheadUrl", "Upload Letterhead"],
  ["rxTemplateUrl", "Upload Rx Template"],
];

export function ProfileFileUploads({
  f,
  setF,
}: {
  f: DocProfile;
  setF: React.Dispatch<React.SetStateAction<DocProfile>>;
}) {
  const onFile =
    (k: "letterheadUrl" | "rxTemplateUrl") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => setF((p) => ({ ...p, [k]: String(r.result ?? "") }));
      r.readAsDataURL(file);
    };
  return (
    <>
      {UPLOADS.map(([k, label]) => (
        <label key={k} className="flex flex-col gap-1 text-xs font-medium">
          {label}
          <input
            type="file"
            accept="image/*"
            onChange={onFile(k)}
            className="text-xs"
          />
          {f[k] && (
            <img
              src={String(f[k])}
              alt={label}
              className="h-12 object-contain"
            />
          )}
        </label>
      ))}
    </>
  );
}
