import type { Metadata } from "next";
import { fraunces, archivo, interTight, jetbrainsMono } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Allison Markovich — Social strategy, content, photography",
  description:
    "I build social presences for things that need to draw a crowd. Social strategy, content creation, and photography from Brooklyn, NY.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    fraunces.variable,
    archivo.variable,
    interTight.variable,
    jetbrainsMono.variable,
  ].join(" ");

  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <body
        className="min-h-full flex flex-col bg-cream text-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
