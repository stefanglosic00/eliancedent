import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eliance Dent — Clinică dentară",
  description:
    "Eliance Dent — stomatologie modernă. Programări rapide, planuri clare de tratament, servicii complete.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: "Eliance Dent",
    description:
      "Clinicǎ dentară modernă. Programări rapide, servicii complete, experiență premium.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
