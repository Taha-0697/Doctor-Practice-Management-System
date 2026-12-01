import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Doctor Practice Management System",
  description: "Multi-hospital clinical, prescription & financial management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased transition-colors">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
