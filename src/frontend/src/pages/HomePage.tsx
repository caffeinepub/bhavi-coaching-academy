import AboutSection from "@/components/AboutSection";
import CoursesSection from "@/components/CoursesSection";
import EnquirySection from "@/components/EnquirySection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function HomePage() {
  const [preselectedCourse, setPreselectedCourse] = useState<
    string | undefined
  >();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // navbar height
      const elementTop = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementTop - offset, behavior: "smooth" });
    }
  };

  const handleEnquireClick = (courseName?: string) => {
    if (courseName) {
      setPreselectedCourse(courseName);
    }
    scrollToSection("contact");
  };

  return (
    <div className="min-h-screen">
      <Navbar onSectionClick={scrollToSection} />

      <main>
        <HeroSection onExploreClick={() => scrollToSection("courses")} />
        <CoursesSection onEnquireClick={handleEnquireClick} />
        <AboutSection />
        <EnquirySection preselectedCourse={preselectedCourse} />
      </main>

      <Footer onSectionClick={scrollToSection} />
    </div>
  );
}
