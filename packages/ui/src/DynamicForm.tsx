import React, { useState } from "react";
import type { FieldConfig } from "@dpms/config";
import { Button } from "./Button";
import { Input } from "./Input";

export function DynamicForm({
  fields,
  onSubmit,
  submitLabel = "Save",
}: {
  fields: FieldConfig[];
  onSubmit: (values: Record<string, string>) => void;
  submitLabel?: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(values);
      }}
    >
      {fields.map((f) => (
        <Input
          key={f.name}
          label={f.label}
          type={f.type === "password" ? "password" : f.type === "number" ? "number" : "text"}
          required={f.required}
          value={values[f.name] ?? ""}
          onChange={(e) => set(f.name, e.target.value)}
        />
      ))}
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}

