import type { Metadata } from "next";
import { AboutOverview } from "@/features/about";

export const metadata: Metadata = {
  title: "About Us | VERIS",
  description:
    "VERIS empowers university ecosystems through digital transformation — meet our mission, vision, and team.",
};

export default function AboutPage() {
  return <AboutOverview />;
}
