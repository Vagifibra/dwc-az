import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DWC.AZ — Azərbaycanın Kreativ Community-si", template: "%s | DWC.AZ" },
  description: "Marketinq, dizayn, startup və AI sahəsindəki 1000+ peşəkar bir arada.",
  keywords: ["community", "marketinq", "dizayn", "startup", "azerbaijan", "bakı"],
  openGraph: {
    title: "DWC.AZ Community",
    description: "Azərbaycanın ən aktiv kreativ peşəkar topluluğu",
    url: "https://dwc-az.vercel.app",
    siteName: "DWC.AZ",
    locale: "az_AZ",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,700;0,900;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
