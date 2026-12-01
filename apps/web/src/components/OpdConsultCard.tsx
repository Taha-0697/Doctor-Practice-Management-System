"use client";
import React from "react";
import { Button, Card } from "@dpms/ui";
import type { OpdAppt, SoapForm } from "@/hooks/useOpdQueue";
import type { useRxItems } from "@/hooks/useRxItems";
import { OpdInlineRx } from "./OpdInlineRx";
import { OpdPatientHeader } from "./OpdPatientHeader";
import { OpdSoapFields } from "./OpdSoapFields";

type Props = {
  current?: OpdAppt;
  soap: SoapForm;
  setSoap: React.Dispatch<React.SetStateAction<SoapForm>>;
  rx: ReturnType<typeof useRxItems>;
  msg: string;
  onComplete: () => void;
};

export function OpdConsultCard({
  current,
  soap,
  setSoap,
  rx,
  msg,
  onComplete,
}: Props) {
  if (!current)
    return (
      <Card>
        <p className="text-sm text-slate-500">
          No patients waiting in OPD queue.
        </p>
      </Card>
    );
  return (
    <Card>
      <OpdPatientHeader current={current} />
      <div className="space-y-2">
        <OpdSoapFields soap={soap} setSoap={setSoap} />
        <OpdInlineRx rx={rx} />
        <Button onClick={onComplete}>Save SOAP & Rx → Next Patient</Button>
        {msg && <p className="text-xs text-emerald-600">{msg}</p>}
      </div>
    </Card>
  );
}
