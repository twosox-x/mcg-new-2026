import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Award, GraduationCap, Globe2 } from "lucide-react";

export default function About() {
  return (
    <>
      <AnimatedBackground />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary/30">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-primary mb-6 font-display"
          >
            About MCG College
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Dedicated to excellence in education and student success. We've been shaping futures for over 20 years.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" 
              alt="Team meeting" 
              className="rounded-2xl shadow-2xl"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At MCG Career College, our mission is to provide high-quality, accessible education that empowers individuals to achieve their career goals. We believe in practical, hands-on learning that bridges the gap between the classroom and the workplace.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <Award className="w-8 h-8 text-accent mb-3" />
                <h4 className="font-bold text-gray-900">Accredited</h4>
                <p className="text-sm text-gray-500">Recognized by industry leaders</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <Globe2 className="w-8 h-8 text-accent mb-3" />
                <h4 className="font-bold text-gray-900">Diverse</h4>
                <p className="text-sm text-gray-500">Global student community</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Our Faculty</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Learn from experienced professionals who are passionate about teaching and mentorship.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors text-center">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <GraduationCap className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-1 text-white">Dr. Sarah Johnson</h3>
                <p className="text-accent text-sm mb-4">Head of Business Dept.</p>
                <p className="text-white/60 text-sm">
                  15+ years of experience in corporate management and educational leadership.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
