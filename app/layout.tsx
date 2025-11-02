import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solo Learning | Shadow Monarch Study System",
  description:
    "Interactive RPG-inspired learning dashboard for Cornelius, the Shadow Monarch of Knowledge."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
