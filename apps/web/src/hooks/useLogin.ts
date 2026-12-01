import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@dpms/api-client";
import { saveSession } from "@/hooks/useSessionGuard";

export function useLogin() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const res = await apiFetch<{ token: string; user?: { role?: string } }>(
        "/api/auth/login",
        { method: "POST", body: JSON.stringify({ identifier, password }) },
      );
      const role = res.user?.role ?? "doctor";
      saveSession(res.token, role);
      router.push(role === "admin" ? "/admin" : "/select-hospital");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  return { identifier, setIdentifier, password, setPassword, error, submit };
}
