import { GraduationCap, Heart } from "lucide-react";

interface FooterProps {
  onSectionClick: (section: string) => void;
}

const quickLinks = [
  { id: "home", label: "Home" },
  { id: "courses", label: "Courses" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

const courseLinks = [
  "Basic Computer Instructor",
  "Senior Computer Instructor",
  "Informatics Assistant",
];

export default function Footer({ onSectionClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-navy-deep text-white">
      {/* Wave top */}
      <div className="overflow-hidden h-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0 Q360 48 720 24 Q1080 0 1440 48 L1440 0 Z"
            fill="oklch(0.15 0.06 265)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gold/20 border border-gold/30">
                <GraduationCap className="w-5 h-5 text-gold" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-white text-lg tracking-tight">
                  Bhavi Coaching Academy
                </span>
                <span className="text-gold text-xs tracking-widest uppercase">
                  Premier Computer Education
                </span>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              Providing quality computer instructor certification since over a
              decade. Empowering educators across Rajasthan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onSectionClick(link.id)}
                    className="text-white/55 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-5">
              Our Courses
            </h4>
            <ul className="space-y-2">
              {courseLinks.map((course) => (
                <li key={course}>
                  <button
                    type="button"
                    onClick={() => onSectionClick("courses")}
                    className="text-white/55 text-sm hover:text-gold transition-colors text-left"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <div>
            © {currentYear} Bhavi Coaching Academy. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-gold mx-1" /> using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold/80 transition-colors ml-1"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
