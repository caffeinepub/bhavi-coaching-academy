import { Button } from "@/components/ui/button";
import { Award, BookOpen, ChevronDown, Users } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onExploreClick: () => void;
}

const stats = [
  { icon: Users, label: "Students Trained", value: "2,000+" },
  { icon: BookOpen, label: "Courses Offered", value: "3" },
  { icon: Award, label: "Years of Excellence", value: "10+" },
];

export default function HeroSection({ onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden gradient-hero noise-overlay"
    >
      {/* Background image overlay */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-banner.dim_1600x700.jpg"
          alt="Bhavi Coaching Academy"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/40 to-navy/80" />
      </div>

      {/* Decorative geometric elements */}
      <div className="absolute top-1/4 right-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.9 0.1 65 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.9 0.1 65 / 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              Premier Computer Education
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Shape Your{" "}
            <span className="relative inline-block">
              <span className="text-gold">Future</span>
              <svg
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 5.5C50 1.5 100 7.5 199 3.5"
                  stroke="oklch(0.72 0.19 65)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            <br />
            in Computer Science
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/75 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
          >
            Bhavi Coaching Academy offers government-recognized computer
            instructor certification courses. Build expertise, gain
            qualifications, and launch a rewarding career in education.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Button
              data-ocid="hero.primary_button"
              onClick={onExploreClick}
              size="lg"
              className="bg-gold text-gold-foreground hover:bg-gold/90 font-bold text-base px-8 h-12 shadow-lg shadow-gold/25"
            >
              Explore Courses
              <ChevronDown className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onExploreClick}
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-semibold h-12 px-8"
            >
              Learn More
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-8 sm:gap-12"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/15 border border-gold/25 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <div className="text-white font-bold text-xl">{value}</div>
                  <div className="text-white/55 text-xs">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          duration: 2,
          ease: "easeInOut",
        }}
      >
        <ChevronDown className="w-6 h-6 text-white/40" />
      </motion.div>
    </section>
  );
}
