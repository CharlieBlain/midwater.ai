import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MidWater — Catch intelligence for pelagic trawlers",
  description:
    "MidWater turns the sonar, sensor, and historical catch data already on your trawler into actionable intelligence. Find more fish, lose less catch, land top quality.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
