import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KRTECH AI | Your 24/7 Business Assistant",
  description: "AI-powered sales assistant by KRTECH. Answer questions, qualify leads and connect customers with your team.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}