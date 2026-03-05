import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitEnquiry } from "@/hooks/useQueries";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface EnquirySectionProps {
  preselectedCourse?: string;
}

const courses = [
  "Basic Computer Instructor",
  "Senior Computer Instructor",
  "Informatics Assistant",
];

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "9784145020 / 9530111000",
    href: "tel:+919784145020",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@bhavicoaching.com",
    href: "mailto:info@bhavicoaching.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "B-31, Khalsa Nagar, Sriganganagar",
    href: "#",
  },
];

export default function EnquirySection({
  preselectedCourse,
}: EnquirySectionProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const {
    mutate: submitEnquiry,
    isPending,
    isError,
    error,
  } = useSubmitEnquiry();

  // Update selected course when preselectedCourse changes
  useEffect(() => {
    if (preselectedCourse) {
      setForm((prev) => ({ ...prev, course: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.course) {
      toast.error("Please fill in all required fields.");
      return;
    }

    submitEnquiry(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        course: form.course,
        message: form.message,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          toast.success("Enquiry submitted! We'll contact you shortly.");
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({ name: "", email: "", phone: "", course: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.96 0.008 260) 0%, oklch(0.15 0.06 265) 100%)",
      }}
    >
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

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
              Get In Touch
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-navy mb-4">
            Start Your Journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have questions about our courses? Fill out the form and our
            counselors will reach out within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-navy rounded-2xl p-8 text-white">
              <h3 className="font-display text-2xl font-bold mb-2">
                Contact Us
              </h3>
              <p className="text-white/65 text-sm mb-8 leading-relaxed">
                Our counselors are available Monday to Saturday, 9 AM to 6 PM to
                answer your queries.
              </p>

              <div className="space-y-5">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gold/15 border border-gold/25 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/25 transition-colors">
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <div className="text-white/50 text-xs">{label}</div>
                      <div className="text-white font-medium text-sm">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Office hours card */}
            <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
              <h4 className="font-display font-bold text-navy text-lg mb-4">
                Office Hours
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mon – Fri</span>
                  <span className="font-medium text-navy">
                    9:00 AM – 6:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-medium text-navy">
                    9:00 AM – 4:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-medium text-destructive">Closed</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border/50">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    data-ocid="enquiry.success_state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center mb-6 shadow-lg">
                      <CheckCircle2 className="w-9 h-9 text-white" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy mb-3">
                      Enquiry Received!
                    </h3>
                    <p className="text-muted-foreground max-w-sm mb-6">
                      Thank you for your interest in Bhavi Coaching Academy. Our
                      counselors will contact you within 24 hours.
                    </p>
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      className="border-navy text-navy hover:bg-navy hover:text-white"
                    >
                      Submit Another Enquiry
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    data-ocid="enquiry.form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <h3 className="font-display text-xl font-bold text-navy mb-6">
                      Send an Enquiry
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="name"
                          className="text-sm font-medium text-foreground"
                        >
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          data-ocid="enquiry.name_input"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                          required
                          className="focus-visible:ring-navy"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="email"
                          className="text-sm font-medium text-foreground"
                        >
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          data-ocid="enquiry.email_input"
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, email: e.target.value }))
                          }
                          required
                          className="focus-visible:ring-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="phone"
                          className="text-sm font-medium text-foreground"
                        >
                          Phone Number{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="enquiry.phone_input"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, phone: e.target.value }))
                          }
                          required
                          className="focus-visible:ring-navy"
                        />
                      </div>

                      {/* Course */}
                      <div className="space-y-1.5">
                        <Label className="text-sm font-medium text-foreground">
                          Course Interested In{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={form.course}
                          onValueChange={(v) =>
                            setForm((p) => ({ ...p, course: v }))
                          }
                        >
                          <SelectTrigger
                            data-ocid="enquiry.course_select"
                            className="focus:ring-navy"
                          >
                            <SelectValue placeholder="Select a course" />
                          </SelectTrigger>
                          <SelectContent>
                            {courses.map((c) => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="message"
                        className="text-sm font-medium text-foreground"
                      >
                        Message{" "}
                        <span className="text-muted-foreground text-xs">
                          (Optional)
                        </span>
                      </Label>
                      <Textarea
                        id="message"
                        data-ocid="enquiry.message_textarea"
                        placeholder="Any specific questions or requirements..."
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                        className="resize-none focus-visible:ring-navy"
                      />
                    </div>

                    {/* Error state */}
                    {isError && (
                      <div
                        data-ocid="enquiry.error_state"
                        className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm"
                      >
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>
                          {error instanceof Error
                            ? error.message
                            : "Failed to submit enquiry. Please try again."}
                        </span>
                      </div>
                    )}

                    {/* Submit */}
                    <Button
                      type="submit"
                      data-ocid="enquiry.submit_button"
                      disabled={isPending}
                      className="w-full bg-navy hover:bg-navy-light text-white font-bold h-12 text-base"
                    >
                      {isPending ? (
                        <>
                          <Loader2
                            data-ocid="enquiry.loading_state"
                            className="mr-2 w-4 h-4 animate-spin"
                          />
                          Submitting...
                        </>
                      ) : (
                        "Submit Enquiry"
                      )}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      By submitting this form, you agree to be contacted by our
                      team regarding your enquiry.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
