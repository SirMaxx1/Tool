import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DentAI – KI-Automatisierung für Zahnarztpraxen",
  description:
    "DentAI automatisiert Terminbuchung, Patientenkommunikation und Abrechnung in Ihrer Zahnarztpraxis. DSGVO-konform, made in Germany.",
};

export default function DentalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
