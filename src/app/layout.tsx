import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PREPATOR — Prepare Smarter. Perform Better. Get Placement Ready.",
    template: "%s | PREPATOR",
  },
  description:
    "PREPATOR is a premium placement preparation platform for DSA practice, coding, mock assessments, interview prep, career tools, and performance analytics.",
  applicationName: "PREPATOR",
  metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "PREPATOR — Prepare Smarter. Perform Better. Get Placement Ready.",
    description:
      "A premium placement preparation platform for students and freshers.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
