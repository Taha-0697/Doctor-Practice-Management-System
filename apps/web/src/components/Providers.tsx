"use client";
import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useSessionGuard } from "@/hooks/useSessionGuard";
import { GlobalApiFeedback } from "@/components/GlobalApiFeedback";

function SessionWatcher() {
  useSessionGuard();
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <SessionWatcher />
      <GlobalApiFeedback />
      {children}
    </QueryClientProvider>
  );
}
