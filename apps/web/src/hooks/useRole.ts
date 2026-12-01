"use client";
import { useEffect, useState } from "react";
import type { Role } from "@dpms/config";

export function useRole(): Role {
  const [role, setRole] = useState<Role>("doctor");
  useEffect(() => {
    setRole((localStorage.getItem("dpms_role") as Role) ?? "doctor");
  }, []);
  return role;
}

