import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Link } from "wouter";
import { ArrowRight, Stethoscope, Briefcase, HandHeart, Laptop, Scale, HardHat } from "lucide-react";

const allPrograms = [
  {
    id: "healthcare-admin",
    category: "Healthcare",
    title: "Medical Office Administration",
    description: "Manage medical practices efficiently with specialized administrative training.",
    icon: <Stethoscope />,
    duration: "12 Months"
  },
  {
    id: "business-management",
    category: "Business",
    title: "Business Management",
    description: "Learn the fundamentals of running a successful business operation.",
    icon: <Briefcase />,
    duration: "14 Months"
  },
  {
    id: "massage-therapy",
    category: "Health & Wellness",
    title: "Massage Therapy",
    description: "Become a registered massage therapist with comprehensive hands-on training.",
    icon: <HandHeart />,
    duration: "24 Months"
  },
  {
    id: "software-dev",
    category: "Technology",
    title: "Software Development",
    description: "Code your future with full-stack development skills.",
    icon: <Laptop />,
    duration: "12 Months"
  },
  {
    id: "paralegal",
    category: "Legal",
    title: "Paralegal Services",
    description: "Support legal professionals with in-depth knowledge of the legal system.",
    icon: <Scale />,
    duration: "18 Months"
  },
  {
    id: "construction-mgmt",
    category: "Trades",
    title: "Construction Management",
    description: "Lead construction projects from planning to completion.",
    icon: <HardHat />,
    duration: "16 Months"
  }
];

export default function Programs() {
  return (
    <>
      <AnimatedBackground />
      <div className="pt-32 pb-24 px-6 container mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-primary mb-6"
          >
            Our Programs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Discover industry-focused programs designed to launch your career. 
            Practical training, expert instructors, and real-world skills.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/programs/${program.id}`}>
                <div className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-accent/20 transition-all duration-300 h-full flex flex-col relative overflow-hidden cursor-pointer">
                  <div className="absolute top-0 left-0 w-2 h-full bg-primary group-hover:bg-accent transition-colors" />
                  
                  <div className="mb-6 flex justify-between items-start">
                    <div className="p-3 rounded-lg bg-secondary text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      {program.icon}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                      {program.duration}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-accent mb-2">{program.category}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-500 mb-6 flex-grow leading-relaxed">
                    {program.description}
                  </p>

                  <div className="flex items-center text-primary font-bold group-hover:text-accent transition-colors">
                    View Program Details <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
