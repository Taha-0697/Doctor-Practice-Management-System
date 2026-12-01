"use client";
import React, { useState } from "react";
import { Button, Input } from "@dpms/ui";

export function ReviewForm({ doctors, onAdd }: { doctors: Array<{ id: string; fullName: string }>; onAdd: (b: Record<string, unknown>) => Promise<unknown> }) {
  const [f, setF] = useState({ doctorId: "", authorName: "", rating: "5", comment: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = f.doctorId || doctors[0]?.id;
    if (id) { await onAdd({ ...f, doctorId: id, rating: Number(f.rating) }); setF((p) => ({ ...p, authorName: "", comment: "" })); }
  };

  return (
    <form onSubmit={submit} className="mb-4 grid items-end gap-2 md:grid-cols-4">
      <select value={f.doctorId || doctors[0]?.id || ""} onChange={set("doctorId")} className="rounded-xl border px-3 py-2 text-sm dark:bg-slate-800">
        {doctors.map((d) => <option key={d.id} value={d.id}>Dr. {d.fullName}</option>)}
      </select>
      <Input label="Reviewer" value={f.authorName} onChange={set("authorName")} required />
      <Input label="Rating (1-5)" type="number" min={1} max={5} value={f.rating} onChange={set("rating")} required />
      <div className="flex items-end gap-2"><Input label="Comment" value={f.comment} onChange={set("comment")} required /><Button type="submit">Add</Button></div>
    </form>
  );
}
