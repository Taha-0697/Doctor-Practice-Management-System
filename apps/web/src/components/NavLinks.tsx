"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/components/navItems";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  const [role, setRole] = useState("doctor");

  useEffect(() => {
    setRole(localStorage.getItem("dpms_role") ?? "doctor");
  }, [path]);

  const items = NAV_ITEMS.filter((n) => n.roles.includes(role));
  return (
    <nav className="space-y-1">
      {items.map((n) => {
        const active =
          path === n.href ||
          (n.href !== "/admin" && path.startsWith(n.href.split("#")[0]));
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={onNavigate}
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
              active
                ? "bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300"
                : "text-slate-600 hover:bg-slate-100/80 dark:text-slate-400"
            }`}
          >
            <span>{n.icon}</span>
            <span>{n.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
