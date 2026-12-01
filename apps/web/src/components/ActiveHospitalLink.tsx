"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/hooks/useRole";

export function ActiveHospitalLink() {
  const role = useRole();
  const path = usePathname();
  const [name, setName] = useState("");
  useEffect(() => {
    setName(localStorage.getItem("dpms_hospital_name") ?? "");
  }, [path]);
  if (role !== "doctor" && role !== "assistant") return null;
  return (
    <Link
      href="/select-hospital"
      className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200"
    >
      {name || "Select Hospital"}
    </Link>
  );
}
