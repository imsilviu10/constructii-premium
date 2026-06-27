import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Construcții Premium",
  description: "Construim case moderne, durabile și elegante.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}