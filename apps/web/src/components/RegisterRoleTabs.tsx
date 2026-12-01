"use client";
import React from "react";
import { Button } from "@dpms/ui";

export function RegisterRoleTabs({
  role,
  onChange,
}: {
  role: "doctor" | "assistant";
  onChange: (r: "doctor" | "assistant") => void;
}) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-2">
      <Button
        type="button"
        variant={role === "doctor" ? "primary" : "secondary"}
        onClick={() => onChange("doctor")}
      >
        Doctor
      </Button>
      <Button
        type="button"
        variant={role === "assistant" ? "primary" : "secondary"}
        onClick={() => onChange("assistant")}
      >
        Assistant
      </Button>
    </div>
  );
}
