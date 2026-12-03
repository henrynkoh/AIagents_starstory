import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Agent Success Stories | 20-Agent Swarm & ELDO Media Factory",
  description:
    "Real global business success stories powered by genuine AI Agent Swarms, audited by Red-Team AI and staged across 10+ media channels via CONNECT AI Browser (ELDO).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
