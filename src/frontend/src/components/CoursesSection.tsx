import type { Course } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetCourses } from "@/hooks/useQueries";
import { ArrowRight, Clock, GraduationCap, IndianRupee } from "lucide-react";
import { motion } from "motion/react";

interface CoursesSectionProps {
  onEnquireClick: (courseName?: string) => void;
}

const courseColors = [
  { accent: "from-blue-600 to-blue-800", badge: "bg-blue-100 text-blue-800" },
  {
    accent: "from-purple-600 to-purple-800",
    badge: "bg-purple-100 text-purple-800",
  },
  {
    accent: "from-emerald-600 to-emerald-800",
    badge: "bg-emerald-100 text-emerald-800",
  },
];

interface CourseExtra {
  fee: number;
}

const courseExtras: CourseExtra[] = [
  { fee: 15000 },
  { fee: 18000 },
  { fee: 15000 },
];

// Fallback courses if backend hasn't loaded
const fallbackCourses: Course[] = [
  {
    name: "Basic Computer Instructor",
    description:
      "A foundational certification for aspiring computer instructors. Learn essential computer skills, teaching methodology, and curriculum development to train beginners effectively.",
    duration: "12 Months",
    eligibility: "10+2 or equivalent",
  },
  {
    name: "Senior Computer Instructor",
    description:
      "Advanced certification for experienced instructors. Master advanced computer applications, lab management, and professional development for senior teaching roles.",
    duration: "12 Months",
    eligibility: "Graduation + Basic Computer Instructor",
  },
  {
    name: "Informatics Assistant",
    description:
      "Specialized training for government and private sector informatics roles. Covers data management, office automation, database administration, and IT infrastructure.",
    duration: "12 Months",
    eligibility: "10+2 with Mathematics/Science",
  },
];

function CourseCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-2 w-full" />
      <CardHeader className="pb-4">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-4 w-1/2 mb-3" />
        <Skeleton className="h-4 w-2/3 mb-6" />
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  );
}

export default function CoursesSection({
  onEnquireClick,
}: CoursesSectionProps) {
  const { data: courses, isLoading, isError } = useGetCourses();

  const displayCourses =
    courses && courses.length > 0 ? courses : fallbackCourses;

  return (
    <section
      id="courses"
      data-ocid="courses.section"
      className="py-24 bg-white relative"
    >
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 64 L0 32 Q360 0 720 32 Q1080 64 1440 32 L1440 64 Z"
            fill="oklch(0.15 0.06 265)"
          />
        </svg>
      </div>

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
              Our Programs
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-navy mb-4">
            Certification Courses
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Government-recognized computer instructor certifications designed to
            prepare you for a successful teaching career.
          </p>
        </motion.div>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="courses.loading_state"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[1, 2, 3].map((i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && !isLoading && (
          <div
            data-ocid="courses.error_state"
            className="text-center py-8 text-muted-foreground"
          >
            <p>
              Showing default course information. Backend connection pending.
            </p>
          </div>
        )}

        {/* Course cards */}
        {!isLoading && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {displayCourses.map((course, idx) => {
                const ocidIndex = (idx + 1) as 1 | 2 | 3;
                const colorScheme = courseColors[idx % courseColors.length];
                return (
                  <motion.div
                    key={course.name}
                    data-ocid={`courses.item.${ocidIndex}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <Card className="overflow-hidden h-full flex flex-col card-hover border-0 shadow-md shadow-navy/8 group">
                      {/* Top accent bar — gradient */}
                      <div
                        className={`h-1.5 w-full bg-gradient-to-r ${colorScheme.accent}`}
                      />

                      <CardHeader className="pb-3 pt-6">
                        {/* Level badge */}
                        <div className="mb-3">
                          <Badge
                            className={`${colorScheme.badge} border-0 font-semibold text-xs`}
                          >
                            Course {idx + 1}
                          </Badge>
                        </div>
                        <CardTitle className="font-display text-xl font-bold text-navy leading-tight group-hover:text-primary transition-colors">
                          {course.name}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground leading-relaxed mt-2">
                          {course.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="flex-1 flex flex-col pt-0">
                        {/* Details */}
                        <div className="space-y-3 mb-6 flex-1">
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/60">
                            <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                            <div>
                              <span className="text-xs text-muted-foreground block">
                                Duration
                              </span>
                              <span className="text-sm font-semibold text-foreground">
                                {course.duration}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/60">
                            <GraduationCap className="w-4 h-4 text-gold flex-shrink-0" />
                            <div>
                              <span className="text-xs text-muted-foreground block">
                                Eligibility
                              </span>
                              <span className="text-sm font-semibold text-foreground">
                                {course.eligibility}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/60">
                            <IndianRupee className="w-4 h-4 text-gold flex-shrink-0" />
                            <div>
                              <span className="text-xs text-muted-foreground block">
                                Course Fee
                              </span>
                              <span className="text-sm font-semibold text-foreground">
                                ₹
                                {courseExtras[
                                  idx % courseExtras.length
                                ].fee.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* CTA */}
                        <Button
                          onClick={() => onEnquireClick(course.name)}
                          className="w-full bg-navy hover:bg-navy-light text-white font-semibold group/btn"
                        >
                          Enquire Now
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Discount banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex items-center gap-4 bg-amber-50 border border-amber-300 rounded-2xl px-6 py-5 shadow-sm"
              data-ocid="courses.panel"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-white font-bold text-lg">
                %
              </div>
              <div>
                <p className="font-bold text-amber-900 text-base leading-snug">
                  🎉 Limited Offer: 50% Discount for First 50 Students!
                </p>
                <p className="text-amber-700 text-sm mt-0.5">
                  Be among the first 50 students to enroll and get 50% off the
                  course fee. Hurry — seats are limited!
                </p>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
