"use client";
import React from "react";
import { Input } from "@dpms/ui";
import { DoctorDegreeFields } from "@/components/DoctorDegreeFields";

type Props = {
  role: "doctor" | "assistant";
  form: Record<string, string>;
  setField: (k: never, v: string) => void;
};

export function RegisterBasicFields({ role, form, setField }: Props) {
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setField(k as never, e.target.value);
  return (
    <>
      <Input
        label="Full Name"
        value={form.fullName}
        onChange={set("fullName")}
        required
      />
      {role === "doctor" && (
        <DoctorDegreeFields form={form} setField={setField} />
      )}
      <div className="grid grid-cols-2 gap-2">
        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={set("email")}
        />
        <Input label="Phone" value={form.phone} onChange={set("phone")} />
      </div>
      <Input
        label="Password (min 8)"
        type="password"
        value={form.password}
        onChange={set("password")}
        required
      />
    </>
  );
}
