import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { content } from "@/data/content";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const { profile } = content;

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.headline.join(" "),
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.headline.join(" "),
    type: "website",
  },
};

export const viewport: Viewport = {
  // Tracks the OS preference. The in-page toggle can't drive a <meta> tag, so
  // these mirror the two token sets in globals.css.
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f2f0eb" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
