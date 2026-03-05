import { CheckCircle2, Heart, Target, Trophy } from "lucide-react";
import { motion } from "motion/react";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide high-quality, accessible computer education that empowers students to build rewarding careers as certified instructors.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "We believe in excellence, integrity, and student-first teaching. Every course is designed with practical skill-building at its core.",
  },
  {
    icon: Trophy,
    title: "Our Outcomes",
    description:
      "Our graduates go on to teach in government schools, private institutes, and coaching centers across Rajasthan and beyond.",
  },
];

const highlights = [
  "Government-recognized certification programs",
  "Experienced faculty with 10+ years of teaching",
  "Modern computer lab with latest software",
  "Placement assistance and career guidance",
  "Affordable fees with installment options",
  "Regular mock tests and practice sessions",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 relative"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.98 0.005 85) 0%, oklch(0.96 0.008 260) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              Our Story
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-navy mb-4">
            About Bhavi Coaching Academy
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A decade of shaping computer education professionals in Rajasthan.
          </p>
        </motion.div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image + decorative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-navy/20">
              <img
                src="/assets/generated/about-academy.dim_800x600.jpg"
                alt="Bhavi Coaching Academy classroom"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-4 shadow-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-navy font-bold text-xl leading-none">
                    10+
                  </div>
                  <div className="text-muted-foreground text-xs">
                    Years of Excellence
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative ring */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-2 border-gold/20 pointer-events-none" />
            <div className="absolute -top-3 -left-3 w-12 h-12 rounded-full border-2 border-gold/30 pointer-events-none" />
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h3 className="font-display text-3xl font-bold text-navy leading-snug">
              Empowering the Next Generation of{" "}
              <span className="text-gold">Computer Educators</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Established over a decade ago, Bhavi Coaching Academy has been the
              trusted name for computer instructor certification in the region.
              We specialize in preparing candidates for government-recognized
              examinations including Basic Computer Instructor, Senior Computer
              Instructor, and Informatics Assistant programs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our academy combines rigorous academic training with practical,
              hands-on experience. Students benefit from expert guidance, modern
              infrastructure, and a supportive learning environment that
              maximizes their chances of success.
            </p>

            {/* Highlights checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map(({ icon: Icon, title, description }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 flex gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-navy/8 flex items-center justify-center">
                <Icon className="w-5 h-5 text-navy" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy text-lg mb-2">
                  {title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
