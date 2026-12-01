"use client";
import React from "react";

export function ImageUploadInput({
  label = "Photo",
  onDataUrl,
}: {
  label?: string;
  onDataUrl: (url: string) => void;
}) {
  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => onDataUrl(String(r.result ?? ""));
    r.readAsDataURL(file);
  };
  return (
    <label className="block space-y-1">
      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
        {label}
      </span>
      <input
        type="file"
        accept="image/*"
        onChange={onFile}
        className="w-full text-xs"
      />
    </label>
  );
}
