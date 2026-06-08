import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/animations/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";

const caseStudies = [
  {
    title: "Local Business Digital Transformation",
    result: "5× ROI on paid social",
    detail: "Norfolk retail group, 14 locations",
  },
  {
    title: "SaaS Lead Generation",
    result: "150% more qualified leads",
    detail: "B2B software, Series A stage",
  },
];

const CaseStudiesSection = () => {
  return (
    <AnimatedSection id="case-studies" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          number="02 — WORK"
          title="Recent results"
          description="Specific engagements, specific numbers. No vanity metrics."
        />

        <div className="grid gap-px bg-border sm:grid-cols-2">
          {caseStudies.map((cs, i) => (
            <Link
              key={i}
              to="/case-studies"
              data-reveal-card
              className="group flex flex-col justify-between bg-background p-8 sm:p-10"
            >
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{cs.detail}</p>
                <h3 className="mt-4 font-heading text-2xl leading-snug sm:text-3xl">
                  {cs.title}
                </h3>
              </div>
              <div className="mt-12 flex items-end justify-between">
                <p className="font-heading text-4xl text-primary sm:text-5xl">{cs.result}</p>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>

        <div data-reveal className="mt-10">
          <Link to="/case-studies" className="link-arrow">
            More case studies <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default CaseStudiesSection;
