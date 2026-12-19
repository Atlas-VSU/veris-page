import { ServicesOverview } from "@/features/services";
import { LandingPage } from "@/features/shared";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services Overview | VERIS",
};

export default function ServicesPage() {
  return (
    <LandingPage>
      <ServicesOverview />
    </LandingPage>
  );
}
