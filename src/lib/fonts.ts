import { Fraunces, Archivo, Inter_Tight, JetBrains_Mono } from "next/font/google";

// Display serif — stand-in for PP Editorial New Ultralight.
// Fraunces at weight 200 gives us the thin editorial feel.
export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["200", "300", "400"],
  style: ["normal", "italic"],
  display: "swap",
});

// Alt display — stand-in for PP Right Grotesk Wide Black.
// Archivo at 900 is our closest free punchy wide sans.
export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "700", "900"],
  display: "swap",
});

// Body — brief's listed fallback for Söhne.
export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600"],
  display: "swap",
});

// Monospace accent for metric numbers, tags, small labels.
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});
