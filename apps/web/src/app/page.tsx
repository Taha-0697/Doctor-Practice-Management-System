"use client";
import React from "react";
import Link from "next/link";
import { Button, Input } from "@dpms/ui";
import { AuthShell } from "@/components/AuthShell";
import { useLogin } from "@/hooks/useLogin";

export default function LoginPage() {
  const { identifier, setIdentifier, password, setPassword, error, submit } =
    useLogin();

  return (
    <AuthShell badge="DPMS Clinical Portal" title="Sign in to your practice">
      <form onSubmit={submit} className="space-y-4">
        <Input
          label="Email or Phone"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
        <Button type="submit" className="w-full">
          Sign In
        </Button>
        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          New doctor?{" "}
          <Link
            href="/register"
            className="font-semibold text-teal-600 hover:underline dark:text-teal-400"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
