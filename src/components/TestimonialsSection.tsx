import AnimatedSection from "@/components/animations/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, TechNova",
    text: "They didn't hand us a deck and disappear. Six months in, organic traffic was up 4× and we finally had a channel mix we could explain to our board.",
  },
  {
    name: "James O'Brien",
    role: "Director, UrbanEdge Realty",
    text: "We went from page three to the top three on Google Maps in one quarter. The phone actually rang — that was the metric that mattered.",
  },
];

const TestimonialsSection = () => {
  return (
    <AnimatedSection id="testimonials" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          number="03 — CLIENTS"
          title="In their words"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {testimonials.map((t) => (
            <blockquote key={t.name} data-reveal-card className="border-l-2 border-primary pl-8">
              <p className="font-heading text-xl leading-relaxed sm:text-2xl">
                "{t.text}"
              </p>
              <footer className="mt-8">
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default TestimonialsSection;
