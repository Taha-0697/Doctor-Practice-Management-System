"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@dpms/ui";
import { AuthShell } from "@/components/AuthShell";
import { RegisterFormBody } from "@/components/RegisterFormBody";
import { RegisterRoleTabs } from "@/components/RegisterRoleTabs";
import { useRegister } from "@/hooks/useRegister";

export default function RegisterPage() {
  const reg = useRegister();

  return (
    <AuthShell badge="Practice Onboarding" title="Create your account">
      <RegisterRoleTabs role={reg.role} onChange={reg.setRole} />
      <form onSubmit={reg.submit} className="space-y-3">
        <RegisterFormBody {...reg} />
        <Button type="submit" className="w-full">
          Create Account
        </Button>
        <p className="text-center text-xs text-slate-500">
          Registered?{" "}
          <Link
            href="/"
            className="font-semibold text-teal-600 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
