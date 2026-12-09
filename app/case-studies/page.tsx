import { Breadcrumbs } from "@/components/Breadcrumbs";
import CaseStudyCard from "@/components/CaseStudyCard";
import ScrollDepthTracker from "@/components/ScrollDepthTracker";
import Section from "@/components/Section";
import { caseStudies } from "@/lib/siteContent";

export const metadata = { title: "Case Studies - Lue & Perez" };

const mobileCopy = {
  "uk-fcl-consolidation": {
    title: "Distributor consolidation",
    highlight: "18% lower freight cost per unit.",
  },
  "private-label-pepper-sauce": {
    title: "Private-label pepper sauce",
    highlight: "Retail-ready packaging and bilingual labels.",
  },
};

export default function CaseStudies() {
  return (
    <Section className="py-7 sm:py-12">
      <ScrollDepthTracker pageName="case-studies" />
      <Breadcrumbs items={[{ href: "/case-studies", label: "Case Studies" }]} />

      <div className="max-w-3xl sm:mt-4">
        <p className="hidden text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 sm:block">Case studies</p>
        <h1 className="text-3xl font-extrabold sm:mt-2 md:text-4xl">
          <span className="sm:hidden">Case studies</span>
          <span className="hidden sm:inline">Examples of how buyer-side problems get solved</span>
        </h1>
        <p className="mt-3 hidden text-slate-600 sm:block md:text-lg">
          These examples are shaped around operating outcomes that matter in B2B trade: cost structure, shelf-life usability, packaging readiness, and route discipline.
        </p>
      </div>

      <div className="mt-4 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} location="case_studies_index" study={study} mobileCopy={mobileCopy[study.slug]} />
        ))}
      </div>
    </Section>
  );
}
