import React from "react";
import type { PatientDoc } from "./patientTypes";

const isImg = (t: string) => /\.(png|jpe?g|webp|gif)$/i.test(t);

export function PatientDocRow({ d }: { d: PatientDoc }) {
  const href =
    d.url ||
    (d.fileKey.startsWith("data:") || d.fileKey.startsWith("http")
      ? d.fileKey
      : "");
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border p-2 dark:border-slate-700">
      <div className="flex items-center gap-2">
        {href && isImg(d.type) && (
          <img
            src={href}
            alt={d.type}
            className="h-10 w-10 rounded object-cover"
          />
        )}
        {href && /\.pdf$/i.test(d.type) && (
          <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
            PDF
          </span>
        )}
        <span>
          {d.type} ({String(d.createdAt).slice(0, 10)})
        </span>
      </div>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-teal-700 underline"
        >
          View
        </a>
      ) : (
        <span className="text-slate-400">{d.fileKey}</span>
      )}
    </div>
  );
}
