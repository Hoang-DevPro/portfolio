import type { Metadata } from "next";
import { Oxanium, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "VO NGUYEN HOANG | Fullstack Developer",
  description:
    "Portfolio of Vo Nguyen Hoang — Fullstack Developer specializing in NestJS, TypeScript, ReactJS, and scalable backend architecture. Building high-performance digital ecosystems.",
  keywords: [
    "Fullstack Developer",
    "NestJS",
    "TypeScript",
    "ReactJS",
    "Next.js",
    "Backend Developer",
    "Portfolio",
    "Vo Nguyen Hoang",
  ],
  authors: [{ name: "Vo Nguyen Hoang" }],
  openGraph: {
    title: "VO NGUYEN HOANG | Fullstack Developer",
    description:
      "Architecting high-performance digital ecosystems with technical precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${oxanium.variable} ${inter.variable} ${jetbrainsMono.variable} circuit-bg`}
      >
        {children}
      </body>
    </html>
  );
}
