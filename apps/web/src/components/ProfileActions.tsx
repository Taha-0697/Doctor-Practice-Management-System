"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@dpms/ui";

export function ProfileActions({
  pending,
  ok,
  err,
}: {
  pending: boolean;
  ok: boolean;
  err: unknown;
}) {
  return (
    <div className="space-y-2 md:col-span-2">
      <div className="flex items-center gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save Profile"}
        </Button>
        <Link
          href="/appointments"
          className="rounded-xl border border-teal-600 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50 dark:text-teal-300"
        >
          Take Appointments →
        </Link>
      </div>
      {ok && (
        <p className="text-xs font-medium text-emerald-600">Profile updated!</p>
      )}
      {Boolean(err) && (
        <p className="text-xs font-medium text-rose-600">
          {err instanceof Error ? err.message : "Update failed"}
        </p>
      )}
    </div>
  );
}
