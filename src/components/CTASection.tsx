import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/animations/AnimatedSection";

const CTASection = () => {
  return (
    <AnimatedSection className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div data-reveal className="flex flex-col gap-8 border border-border p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div className="max-w-lg">
            <h2 className="font-heading text-3xl sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-muted-foreground">
              30-minute call. No pitch deck. We'll tell you honestly if we're not the right fit.
            </p>
          </div>
          <Link to="/contact" className="btn-primary shrink-0">
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default CTASection;
