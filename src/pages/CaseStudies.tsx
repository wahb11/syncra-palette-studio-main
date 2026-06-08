import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { caseStudiesData } from "./CaseStudyDetail";

const CaseStudies = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 relative">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-4 inline-flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Case Studies
              </span>
            </motion.div>

            <motion.h1
              className="mb-6 font-heading text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              See How We Help Businesses{" "}
              <motion.span
                className="gradient-text inline-block"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
              >
                Thrive
              </motion.span>
            </motion.h1>

            <motion.p
              className="mx-auto max-w-3xl text-lg text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              We don't just talk about results — we deliver them. Explore real stories of measurable success
              from businesses across industries.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {caseStudiesData.map((cs, i) => (
              <Link
                key={cs.slug}
                to={`/case-studies/${cs.slug}`}
                className="block"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.95, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    type: "spring",
                    stiffness: 100,
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    transition: { duration: 0.3, type: "spring", stiffness: 300 },
                  }}
                  className="group glass-card rounded-xl p-8 transition-all hover:glow-border cursor-pointer relative overflow-hidden h-full"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0"
                    whileHover={{
                      background: "linear-gradient(135deg, hsl(var(--primary) / 0.1) 0%, transparent 60%, hsl(var(--accent) / 0.08) 100%)"
                    }}
                    transition={{ duration: 0.4 }}
                  />

                  <motion.div
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary/0 to-transparent"
                    whileHover={{ via: "hsl(var(--primary) / 0.6)" }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {cs.tags.map((tag, j) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8, x: -10 }}
                          whileInView={{ opacity: 1, scale: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.3 + j * 0.06,
                            type: "spring",
                            stiffness: 200,
                          }}
                          whileHover={{
                            scale: 1.1,
                            backgroundColor: "hsl(var(--primary) / 0.2)",
                            transition: { duration: 0.2 }
                          }}
                          className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary cursor-pointer"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    <p className="mb-2 text-xs font-semibold text-primary uppercase tracking-wider">{cs.company}</p>
                    <h3 className="mb-3 font-heading text-2xl transition-colors group-hover:text-primary">{cs.title}</h3>
                    <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{cs.description}</p>

                    <div className="mb-5 grid grid-cols-3 gap-4 py-4 border-y border-border/50">
                      {Object.entries(cs.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="font-heading text-xl text-primary">{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    <p className="mb-5 text-sm font-medium text-foreground">{cs.result}</p>

                    <motion.span
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 }}
                      whileHover={{ gap: "0.75rem" }}
                    >
                      View Details
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </motion.span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default CaseStudies;
