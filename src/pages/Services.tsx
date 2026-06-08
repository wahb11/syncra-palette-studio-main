import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, Grid3X3, LayoutList, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import AnimatedCounter from "@/components/animations/AnimatedCounter";

const categories = [
  "All",
  "Growth",
  "Brand",
  "Development",
  "Paid",
  "Operations",
] as const;

type Category = (typeof categories)[number];

const getCategory = (slug: string): Exclude<Category, "All"> => {
  if (slug.includes("web-development") || slug.includes("app-marketing")) return "Development";
  if (slug.includes("branding") || slug.includes("brand-strategy")) return "Brand";
  if (slug.includes("performance") || slug.includes("influencer")) return "Paid";
  if (slug.includes("analytics") || slug.includes("ai-services")) return "Operations";
  return "Growth";
};

const categoryColors: Record<Exclude<Category, "All">, string> = {
  Growth: "bg-primary/10 text-primary",
  Brand: "bg-violet-500/10 text-violet-500",
  Development: "bg-blue-500/10 text-blue-500",
  Paid: "bg-amber-500/10 text-amber-500",
  Operations: "bg-rose-500/10 text-rose-500",
};

const Services = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? services
        : services.filter((service) => getCategory(service.slug) === activeCategory),
    [activeCategory],
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section with unique animation */}
      <section className="relative overflow-hidden pt-32 pb-16">
        {/* Animated background */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute -left-24 top-20 h-[300px] w-[300px] rounded-full bg-primary/10 blur-[120px]"
            animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-0 top-10 h-[360px] w-[360px] rounded-full bg-accent/10 blur-[120px]"
            animate={{ x: [0, -60, 0], y: [0, 25, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Animated grid pattern */}
          <motion.div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)`,
              backgroundSize: '30px 30px',
            }}
            animate={{ opacity: [0.02, 0.05, 0.02] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Floating icons background */}
        {services.slice(0, 6).map((service, i) => (
          <motion.div
            key={service.slug}
            className="pointer-events-none absolute opacity-10"
            style={{
              left: `${10 + i * 15}%`,
              top: `${15 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -30 - i * 5, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          >
            <service.icon className="h-12 w-12 text-primary" />
          </motion.div>
        ))}

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 text-center"
          >
            <motion.div
              className="mb-4 inline-flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="h-4 w-4 text-primary" />
              </motion.div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Services Hub
              </span>
            </motion.div>

            <motion.h1
              className="mb-4 font-heading text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Built for{" "}
              <motion.span
                className="gradient-text inline-block"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
                whileHover={{ scale: 1.05 }}
              >
                Momentum
              </motion.span>
            </motion.h1>

            <motion.p
              className="mx-auto max-w-3xl text-lg text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Pick a category, compare service strengths, and jump into details. This page is designed
              to help you find the right growth path faster.
            </motion.p>

            {/* Stats bar */}
            <motion.div
              className="mt-8 flex justify-center gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {[
                { label: "Services", value: services.length, suffix: "" },
                { label: "Categories", value: categories.length - 1, suffix: "" },
                { label: "Industries", value: 50, suffix: "+" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <div className="font-heading text-3xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      trigger={false}
                      className="gradient-text"
                    />
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Category filters with enhanced styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-10"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filter by category</span>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category, i) => (
                <motion.button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                      : "border-border bg-secondary text-muted-foreground hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {category}
                  {category !== "All" && (
                    <span className="ml-2 opacity-60">
                      ({services.filter(s => getCategory(s.slug) === category).length})
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-6 flex items-center justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div>
              <h2 className="font-heading text-2xl">
                {activeCategory === "All" ? "All Services" : `${activeCategory} Services`}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {filtered.length} service{filtered.length !== 1 ? "s" : ""} available
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Grid3X3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <LayoutList className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + viewMode}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={viewMode === "grid" ? "grid gap-6 md:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-4"}
            >
              {filtered.map((service, index) => (
                <motion.div
                  layout
                  key={service.slug}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.2, type: "spring", stiffness: 400 }
                  }}
                  className={`group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 ${
                    viewMode === "list" ? "flex gap-6 p-6" : "p-7"
                  }`}
                >
                  {/* Animated corner glow */}
                  <motion.div
                    className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/0 blur-3xl transition-all duration-500"
                    whileHover={{ backgroundColor: "hsl(var(--primary) / 0.15)" }}
                  />

                  <div className={viewMode === "list" ? "flex items-start gap-6 w-full" : ""}>
                    <div className={`mb-5 flex items-center gap-4 ${viewMode === "list" ? "mb-0 shrink-0" : ""}`}>
                      <motion.div
                        className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <service.icon className="h-7 w-7 text-primary" />
                      </motion.div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold ${categoryColors[getCategory(service.slug)]}`}>
                          {getCategory(service.slug)}
                        </span>
                      </div>

                      <h3 className="mb-2 font-heading text-xl transition-colors group-hover:text-primary">
                        {service.title}
                      </h3>
                      <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                        {service.desc}
                      </p>

                      {viewMode === "grid" && (
                        <ul className="mb-6 space-y-2">
                          {service.features.slice(0, 3).map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-foreground/90">
                              <span className="text-primary mt-1">•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}

                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary group/link"
                      >
                        Explore Service
                        <motion.span
                          className="inline-block"
                          whileHover={{ x: 3, y: -3 }}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </motion.span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default Services;
