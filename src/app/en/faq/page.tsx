import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { FaqPageView } from "@/components/pages/FaqPageView";

export const metadata: Metadata = {
  title: "FAQ & Funding (BAFA / § 35c EStG) Blow-In Insulation | DEIKE & SOHN",
  description:
    "Answers to homeowner questions on suitability, mold prevention, installation time, attic storage, OKAL prefab homes, and German energy incentives.",
  alternates: buildAlternates("faq", "en"),
};

export default function EnglishFaqPage() {
  return <FaqPageView locale="en" />;
}
