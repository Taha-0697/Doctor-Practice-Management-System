"use client";
import React from "react";
import { Input } from "@dpms/ui";

type Props = {
  f: { fullName: string; email: string; password: string };
  set: (
    k: "fullName" | "email" | "password",
  ) => (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function AdminBasicInputs({ f, set }: Props) {
  return (
    <>
      <Input
        label="Full Name"
        value={f.fullName}
        onChange={set("fullName")}
        required
      />
      <Input
        label="Email"
        type="email"
        value={f.email}
        onChange={set("email")}
        required
      />
      <Input
        label="Password"
        type="password"
        value={f.password}
        onChange={set("password")}
        required
      />
    </>
  );
}
