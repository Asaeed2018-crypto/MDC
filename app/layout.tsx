import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "MDC | Technology Consultancy",
  description:
    "Enterprise technology consultancy specialising in AI implementation, cloud architecture, platform engineering, and data strategy.",
  keywords: ["technology consultancy", "AI implementation", "cloud architecture", "digital transformation"],
  openGraph: {
    title: "MDC | Technology Consultancy",
    description: "We build the technology foundations that let businesses move at the speed of AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
