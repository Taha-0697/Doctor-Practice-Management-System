"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { configureApiClient } from "@dpms/api-client";
import { clearSession, IDLE_TIMEOUT_MS } from "@/hooks/sessionStorage";

export { saveSession, clearSession } from "@/hooks/sessionStorage";

export function useSessionGuard() {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("dpms_token");
    const last = Number(localStorage.getItem("dpms_last_active") ?? 0);
    if (token && Date.now() - last > IDLE_TIMEOUT_MS) {
      clearSession();
      if (path !== "/" && path !== "/register") router.replace("/");
      return;
    }
    if (token) {
      configureApiClient({ token });
      if (path === "/") router.replace(localStorage.getItem("dpms_role") === "admin" ? "/admin" : "/select-hospital");
    }
    const touch = () => localStorage.getItem("dpms_token") && localStorage.setItem("dpms_last_active", String(Date.now()));
    const evts = ["click", "keydown", "mousemove", "scroll", "touchstart"];
    evts.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    const id = setInterval(() => {
      if (localStorage.getItem("dpms_token") && Date.now() - Number(localStorage.getItem("dpms_last_active") ?? 0) > IDLE_TIMEOUT_MS) {
        clearSession();
        router.replace("/");
      }
    }, 30000);
    return () => { evts.forEach((e) => window.removeEventListener(e, touch)); clearInterval(id); };
  }, [path, router]);
}
