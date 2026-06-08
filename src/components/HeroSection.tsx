import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/animations/AnimatedSection";
import AnimatedCounter from "@/components/animations/AnimatedCounter";
import { companyStats } from "@/data/stats";

const HeroSection = () => {
  return (
    <AnimatedSection
      id="home"
      className="relative border-b border-border pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-16 lg:grid-cols-[1fr_auto]">
          <div data-reveal>
            <p className="mb-6 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              NORFOLK, VA — EST. 2011
            </p>

            <h1 className="max-w-3xl text-[2.75rem] leading-[1.08] sm:text-6xl lg:text-7xl">
              We build digital systems that turn attention into{" "}
              <em className="accent-word">revenue.</em>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground">
              Synthrasoft is a small senior team — strategists, designers, and engineers —
              working with companies that have outgrown DIY marketing.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Book a call
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/case-studies" className="btn-ghost">
                See our work
              </Link>
            </div>
          </div>

          <div data-reveal className="grid grid-cols-2 gap-x-10 gap-y-6 border-t border-border pt-8 lg:border-t-0 lg:pt-0">
            {companyStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl text-foreground sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} trigger={false} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default HeroSection;
