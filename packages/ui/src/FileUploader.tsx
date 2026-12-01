import React from "react";

export function FileUploader({
  label,
  accept = ".pdf,image/*",
  onFile,
}: {
  label: string;
  accept?: string;
  onFile: (file: File) => void;
}) {
  return (
    <label className="block cursor-pointer rounded-lg border-2 border-dashed border-slate-300 p-4 text-center hover:border-teal-600">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
    </label>
  );
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">
      {message}
    </div>
  );
}

