import React from "react";
import { Card, Input, SearchSelect } from "@dpms/ui";

export type MedOption = {
  id: string;
  brandName: string;
  genericName: string;
  formula: string;
};

export function MedicineSearchCard(props: {
  query: string;
  onQueryChange: (v: string) => void;
  meds: MedOption[];
  onAddMed: (m: MedOption) => void;
  notes: string;
  onNotesChange: (v: string) => void;
}) {
  return (
    <Card
      title="Search Medicine (Brand / Generic / Formula)"
      className="no-print space-y-4"
    >
      <SearchSelect
        query={props.query}
        onQueryChange={props.onQueryChange}
        items={props.meds}
        renderLabel={(m) => `${m.brandName} (${m.genericName} - ${m.formula})`}
        onSelect={props.onAddMed}
        placeholder="Type Panadol, Paracetamol, Amoxicillin..."
      />
      <Input
        label="Clinical Notes"
        value={props.notes}
        onChange={(e) => props.onNotesChange(e.target.value)}
      />
    </Card>
  );
}
