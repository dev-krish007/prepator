import type { Metadata } from "next";
import LandingPage from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "PREPATOR — Prepare Smarter. Perform Better. Get Placement Ready.",
  description: "A premium placement preparation platform for DSA, mock assessments, interview prep, career tools, and analytics.",
};

export default function Home() {
  return <LandingPage />;
}
