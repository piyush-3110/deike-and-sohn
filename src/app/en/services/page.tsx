import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ServicesOverviewView } from "@/components/pages/ServicesOverviewView";

export const metadata: Metadata = {
  title: "Services: Blow-In Insulation & Roof Restoration Hanover | DEIKE & SOHN",
  description:
    "All services by DEIKE & SOHN GmbH: cavity walls, hollow ceilings, walkable attic floors, pitched roof slopes, knee walls, and DeikeFLEXX-7 joint sealing.",
  alternates: buildAlternates("services", "en"),
};

export default function EnglishServicesPage() {
  return <ServicesOverviewView locale="en" />;
}
