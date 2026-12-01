import React, { useState } from "react";
import { SafeAreaView } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LoginScreen } from "./src/screens/LoginScreen";
import { HospitalSelectScreen } from "./src/screens/HospitalSelectScreen";
import { DashboardScreen } from "./src/screens/DashboardScreen";

const qc = new QueryClient();
type Screen = "login" | "hospital" | "dashboard";

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  return (
    <QueryClientProvider client={qc}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f8fafc" }}>
        {screen === "login" && <LoginScreen onSuccess={() => setScreen("hospital")} />}
        {screen === "hospital" && <HospitalSelectScreen onSelect={() => setScreen("dashboard")} />}
        {screen === "dashboard" && <DashboardScreen onSwitchHospital={() => setScreen("hospital")} />}
      </SafeAreaView>
    </QueryClientProvider>
  );
}

