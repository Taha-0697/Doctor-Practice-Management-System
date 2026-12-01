import { useState } from "react";
import { apiFetch, configureApiClient } from "@dpms/api-client";

export function useMobileLogin(onSuccess: () => void) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    try {
      const res = await apiFetch<{ token: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
      configureApiClient({ token: res.token });
      onSuccess();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
    }
  }

  return { identifier, setIdentifier, password, setPassword, error, submit };
}

