import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Users,
  MapPin,
  Award,
  ExternalLink,
  BadgeCheck,
  Ticket,
  TriangleAlert,
  Minus,
  Plus,
} from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  studentNumber: z.string().min(3, "Student number is required"),
  programName: z.string().min(1, "Program selection is required"),
  completionDate: z.string().min(4, "Completion date is required"),
  guestTickets: z.number().int().min(0),
  eligibility: z.boolean().refine(val => val === true, "You must confirm eligibility to graduate"),
});

type FormValues = z.infer<typeof formSchema>;

const programs = [
  "Healthcare",
  "Business",
  "Massage Therapy", 
  "Information Technology",
  "Personal Support Worker",
  "Early Childhood Education",
  "Accounting",
  "Office Administration"
];

export default function Graduation() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      studentNumber: "",
      programName: "",
      completionDate: "",
      guestTickets: 0,
      eligibility: false,
    }
  });

  const guestTickets = form.watch("guestTickets");
  const graduateTicketPrice = 30;
  const totalAmount = (1 + (guestTickets ?? 0)) * graduateTicketPrice;

  const onSubmit = async (data: FormValues) => {
    setIsPending(true);
    console.log("Graduation registration:", data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitted(true);
    setIsPending(false);
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <AnimatedBackground />

      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-white" />
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=2400&h=1400&fit=crop&crop=center&auto=format&q=80"
            alt="Graduation celebration"
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Class of 2026</span>
            </div>

            <h1 className="mt-5 text-4xl md:text-6xl font-bold font-display text-white leading-tight">
              Graduation Registration
              <span className="block text-accent">Now Open</span>
            </h1>

            <p className="mt-4 text-white/80 text-base md:text-lg max-w-2xl">
              Congratulations on reaching this incredible milestone at MCG Career College! It's time to celebrate your hard work, dedication, and success.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => scrollToId("graduation-form")}
                className="px-6 py-3 rounded-xl bg-accent text-primary font-semibold shadow-lg shadow-black/20 hover:brightness-110 transition"
              >
                Register Now
              </button>
              <button
                type="button"
                onClick={() => scrollToId("ceremony-details")}
                className="px-6 py-3 rounded-xl bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/15 transition"
              >
                View Details
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="ceremony-details" className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display text-gray-900">Ceremony Details</h2>
            <p className="mt-2 text-gray-600">Everything you need to know about the upcoming graduation ceremony.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Date</p>
              <p className="mt-1 font-semibold text-gray-900">Monday, June 01, 2026</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Venue</p>
              <p className="mt-1 font-semibold text-gray-900">SAIT, Irene Lewis Atrium</p>
              <p className="mt-1 text-sm text-gray-500">(Heritage Hall)</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <ExternalLink className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Address</p>
              <p className="mt-1 font-semibold text-gray-900">1301 16 Ave NW, Calgary, AB</p>
              <a
                className="mt-2 inline-flex items-center gap-2 text-sm text-emerald-700 font-semibold hover:underline"
                href="https://www.google.com/maps?q=1301+16+Ave+NW,+Calgary,+AB"
                target="_blank"
                rel="noreferrer"
              >
                View on Map
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Doors Open</p>
              <p className="mt-1 font-semibold text-gray-900">10:00 AM MST</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display text-gray-900">Eligibility Requirements</h2>
            <p className="mt-2 text-gray-600">To participate in the June 2026 ceremony, students must meet the following criteria.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="w-5 h-5 text-emerald-700" />
              </div>
              <p className="text-gray-700">Your program completion date must fall between May 2025 and May 2026.</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="w-5 h-5 text-emerald-700" />
              </div>
              <p className="text-gray-700">All required coursework and assignments must be submitted and graded.</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="w-5 h-5 text-emerald-700" />
              </div>
              <p className="text-gray-700">All tuition fees must be paid in full prior to registration.</p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <BadgeCheck className="w-5 h-5 text-emerald-700" />
              </div>
              <p className="text-gray-700">Students currently on practicum may register; official diplomas are issued only after all practicum requirements are verified.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display text-gray-900">Kids &amp; Family Policy</h2>
            <p className="mt-2 text-gray-600">We welcome families to celebrate this special day. Please adhere to the following guidelines.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Supervision</p>
                <p className="text-gray-700 mt-1">Children under the age of 12 must be accompanied by an adult guest at all times.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Seating</p>
                <p className="text-gray-700 mt-1">Kids are not permitted to sit with the graduates during the ceremony; they must remain in the guest seating area with a supervising adult.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Young Children</p>
                <p className="text-gray-700 mt-1">For children under 5, if they become restless or vocal, the supervising adult should step into the atrium lobby momentarily to maintain the formal atmosphere.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Ticket className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Tickets</p>
                <p className="text-gray-700 mt-1">A standard ticket ($30) is required for every guest, regardless of age, to ensure we remain within venue capacity limits.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="graduation-form" className="bg-gray-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display text-gray-900">Graduation Registration Form</h2>
            <p className="mt-2 text-gray-600">Please complete the form below to secure your seat at the ceremony.</p>
          </div>

          <div className="mt-10 max-w-4xl mx-auto">
            {isSubmitted ? (
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 text-center">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Registration Received!</h3>
                <p className="text-gray-600 mb-6">Thank you for registering for graduation. We'll send you a confirmation email with all the details.</p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
                >
                  Register Another Student
                </button>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100">
                <div className="flex items-start gap-4 pb-6 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Personal &amp; Program Info</h3>
                  </div>
                </div>

                <div className="pt-6 space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">First Name</label>
                      <input
                        {...form.register("firstName")}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        placeholder="Enter your first name"
                      />
                      {form.formState.errors.firstName && (
                        <p className="text-xs text-red-500">{form.formState.errors.firstName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Last Name</label>
                      <input
                        {...form.register("lastName")}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        placeholder="Enter your last name"
                      />
                      {form.formState.errors.lastName && (
                        <p className="text-xs text-red-500">{form.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Student ID</label>
                    <input
                      {...form.register("studentNumber")}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="Enter your student ID"
                    />
                    {form.formState.errors.studentNumber && (
                      <p className="text-xs text-red-500">{form.formState.errors.studentNumber.message}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Email Address</label>
                      <input
                        {...form.register("email")}
                        type="email"
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        placeholder="your.email@example.com"
                      />
                      {form.formState.errors.email && (
                        <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                      <input
                        {...form.register("phone")}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        placeholder="(123) 456-7890"
                      />
                      {form.formState.errors.phone && (
                        <p className="text-xs text-red-500">{form.formState.errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Program Name</label>
                    <select
                      {...form.register("programName")}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
                    >
                      <option value="">Select your program</option>
                      {programs.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    {form.formState.errors.programName && (
                      <p className="text-xs text-red-500">{form.formState.errors.programName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Completion Date (MM/YYYY)</label>
                    <input
                      {...form.register("completionDate")}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="MM/YYYY"
                    />
                    {form.formState.errors.completionDate && (
                      <p className="text-xs text-red-500">{form.formState.errors.completionDate.message}</p>
                    )}
                  </div>

                  <div className="pt-2 space-y-2">
                    <label className="flex items-start gap-3 text-sm text-gray-700">
                      <input
                        {...form.register("eligibility")}
                        type="checkbox"
                        className="w-4 h-4 mt-1 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span>I confirm that I am eligible to graduate and have completed all program requirements.</span>
                    </label>
                    {form.formState.errors.eligibility && (
                      <p className="text-xs text-red-500">{form.formState.errors.eligibility.message}</p>
                    )}
                  </div>

                  <div className="rounded-xl bg-gray-50 border border-gray-100 p-4">
                    <p className="text-sm text-gray-600">
                      Participation in the graduation ceremony does not guarantee diploma issuance.
                    </p>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <h4 className="font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Diploma Distribution Notice
                    </h4>
                    <p className="text-sm text-yellow-700">
                      Diplomas will be distributed within 4-6 weeks after successful completion of all program requirements and final grades verification.
                    </p>
                  </div>

                  <div className="pt-6" />

                  <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold">2</div>
                      <div>
                        <h3 className="font-bold text-gray-900">Tickets</h3>
                      </div>
                    </div>

                    <div className="mt-5 space-y-3">
                      <div className="rounded-xl bg-emerald-50/50 border border-emerald-100 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <Ticket className="w-5 h-5 text-emerald-700" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Graduate Ticket</p>
                            <p className="text-xs text-gray-500">Required · Inclusive of one gown</p>
                          </div>
                        </div>
                        <p className="font-bold text-gray-900">${graduateTicketPrice.toFixed(2)}</p>
                      </div>

                      <div className="rounded-xl bg-white border border-gray-100 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
                            <Users className="w-5 h-5 text-gray-700" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">Guest Tickets</p>
                            <p className="text-xs text-gray-500">${graduateTicketPrice}.00 each</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => form.setValue("guestTickets", Math.max(0, (guestTickets ?? 0) - 1), { shouldDirty: true })}
                            className="w-9 h-9 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center"
                            aria-label="Decrease guest tickets"
                          >
                            <Minus className="w-4 h-4 text-gray-700" />
                          </button>

                          <p className="w-8 text-center font-semibold text-gray-900">{guestTickets ?? 0}</p>

                          <button
                            type="button"
                            onClick={() => form.setValue("guestTickets", (guestTickets ?? 0) + 1, { shouldDirty: true })}
                            className="w-9 h-9 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center"
                            aria-label="Increase guest tickets"
                          >
                            <Plus className="w-4 h-4 text-gray-700" />
                          </button>
                        </div>
                      </div>

                      <div className="rounded-xl bg-emerald-900 text-white px-5 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold">Total Amount</span>
                        </div>
                        <p className="text-lg font-bold">${totalAmount.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                  >
                    {isPending ? "Submitting..." : "Register"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold font-display text-gray-900">Registration &amp; Fees</h2>
            <p className="mt-2 text-gray-600">Straightforward pricing with everything you need to know.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <Ticket className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Ticket Price</p>
              <p className="mt-1 font-bold text-gray-900">$30 per person</p>
              <p className="mt-1 text-sm text-gray-500">Applies to both Graduates and Guests</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Registration Deadline</p>
              <p className="mt-1 font-bold text-gray-900">May 01, 2026</p>
              <p className="mt-1 text-sm text-gray-500">No registrations accepted after this date</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center">
                <TriangleAlert className="w-6 h-6 text-emerald-700" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-gray-500 font-semibold">Refund Policy</p>
              <p className="mt-1 font-bold text-gray-900">All fees are non-refundable</p>
              <p className="mt-1 text-sm text-gray-500">Please ensure you are eligible before paying</p>
            </div>
          </div>

          <div className="mt-6 max-w-5xl mx-auto rounded-xl bg-gray-50 border border-gray-100 p-4 text-center">
            <p className="text-sm text-gray-600">
              Please verify all information before submitting. MCG Career College is not responsible for incorrect or excess payments.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
