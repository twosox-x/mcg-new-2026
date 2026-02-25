import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { CheckCircle2, Calendar, Clock, Award, ArrowLeft } from "lucide-react";

export default function ProgramDetails() {
  const { id } = useParams();
  
  // In a real app, fetch data based on ID. 
  // For demo, we'll use static content but "pretend" it's dynamic.
  const programTitle = id?.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ") || "Program Details";

  return (
    <>
      <AnimatedBackground />
      
      {/* Header */}
      <div className="bg-primary text-white pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/programs">
            <button className="flex items-center text-white/70 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Programs
            </button>
          </Link>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display mb-6 text-white"
          >
            {programTitle}
          </motion.h1>
          <div className="flex flex-wrap gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" /> <span>14 Months</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" /> <span>Next Intake: Sept 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" /> <span>Diploma</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <motion.section 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Program Overview</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                This comprehensive program is designed to equip students with the essential skills and theoretical knowledge required to excel in the field. Through a blend of classroom instruction and practical application, you will develop the confidence to tackle real-world challenges.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mt-4">
                Our curriculum is constantly updated to reflect current industry standards, ensuring that our graduates are competitive in the job market immediately upon completion.
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">What You Will Learn</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Core industry fundamentals",
                  "Advanced technical skills",
                  "Professional communication",
                  "Project management basics",
                  "Ethics and compliance",
                  "Software proficiency"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Career Opportunities</h2>
              <p className="text-gray-600 mb-6">Graduates of this program often find employment in roles such as:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 marker:text-accent">
                <li>Junior Specialist</li>
                <li>Project Coordinator</li>
                <li>Technical Analyst</li>
                <li>Department Supervisor</li>
              </ul>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
              <h3 className="text-2xl font-bold text-primary mb-6">Admissions</h3>
              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Prerequisites</h4>
                  <p className="text-sm text-gray-600">High School Diploma or equivalent (GED). English proficiency required.</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Tuition & Fees</h4>
                  <p className="text-sm text-gray-600">Contact us for the latest tuition schedule and financial aid options.</p>
                </div>
              </div>
              
              <Link href="/contact">
                <button className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent/90 shadow-lg hover:shadow-xl transition-all mb-4">
                  Apply for this Program
                </button>
              </Link>
              <button className="w-full py-4 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary/80 transition-all">
                Download Brochure
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
