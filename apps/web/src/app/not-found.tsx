import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Page not found
      </h1>
      <Link
        href="/"
        className="text-sm font-semibold text-teal-600 hover:underline"
      >
        Return to Sign In
      </Link>
    </div>
  );
}
