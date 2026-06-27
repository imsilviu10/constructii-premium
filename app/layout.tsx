import type { Metadata } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Construcții Premium",
  description:
    "Construim locuințe moderne, durabile și elegante folosind materiale premium și o echipă cu experiență.",

  keywords: [
    "case la cheie",
    "construcții",
    "construcții premium",
    "renovări",
    "fațade",
    "acoperișuri",
  ],

  icons: {
    icon: "/favicon.png",
  },

  openGraph: {
    title: "Construcții Premium",
    description:
      "Construim locuințe moderne, durabile și elegante folosind materiale premium.",
    url: "https://constructii-premium.ro",
    siteName: "Construcții Premium",
    locale: "ro_RO",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Construcții Premium",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Construcții Premium",
    description:
      "Construim locuințe moderne, durabile și elegante folosind materiale premium.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}