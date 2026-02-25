import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Trophy, Building2, CheckCircle2 } from "lucide-react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GeometricPattern, FloatingParticles, GradientMesh, WavePattern } from "@/components/PatternBackgrounds";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <motion.div 
          className="absolute top-20 right-[-10%] w-[40vw] h-[40vw] rounded-full bg-accent/5 blur-3xl -z-10"
          animate={{ scale: [1, 1.2, 1], rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-bold text-sm tracking-wide">
              FUTURE FOCUSED EDUCATION
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-primary">
              Launch Your Career with <span className="text-accent">Confidence</span>
            </h1>
            <p className="text-lg text-muted-foreground md:max-w-md leading-relaxed">
              Join a community dedicated to excellence. Hands-on training, expert faculty, and a pathway to your dream career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/programs">
                <button className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                  Explore Programs
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="px-8 py-4 bg-white border-2 border-primary/10 text-primary rounded-xl font-semibold hover:bg-primary/5 hover:border-primary transition-all">
                  Contact Admissions
                </button>
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
               {/* Happy student graduating */}
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=900&fit=crop&crop=center&auto=format&q=80"
                alt="Students graduating" 
                className="w-full h-auto object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=900&fit=crop&crop=center&auto=format&q=80";
                }}
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-10 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Programs Overview Grid */}
      <section className="py-24 bg-white/50 backdrop-blur-sm relative overflow-hidden">
        <FloatingParticles count={15} colors={["#0E6B64", "#F5A623"]} className="absolute inset-0" />
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Featured Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our industry-recognized diploma programs designed to get you hired.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {programs.map((prog, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Link href={`/programs/${prog.id}`}>
                  <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-accent/30 transition-all duration-300 h-full flex flex-col cursor-pointer">
                    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      {prog.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{prog.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 flex-grow">{prog.desc}</p>
                    <div className="flex items-center text-accent text-sm font-semibold group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why MCG Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <GeometricPattern variant="triangles" color="#ffffff" opacity={0.08} className="absolute inset-0" />
        <GradientMesh colors={["#0E6B64", "#F5A623", "#ffffff"]} className="absolute inset-0" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">Why Choose MCG?</h2>
              <div className="space-y-8">
                {[
                  { title: "Expert Faculty", desc: "Learn from industry professionals with years of real-world experience." },
                  { title: "Career Support", desc: "Dedicated career services to help you land your dream job after graduation." },
                  { title: "Modern Facilities", desc: "Train in state-of-the-art labs and classrooms designed for success." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-accent">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2 font-display">{item.title}</h4>
                      <p className="text-white/70 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-3xl transform rotate-3 translate-x-2 translate-y-2"></div>
              {/* Classroom or campus lifestyle image */}
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop" 
                alt="Campus Life" 
                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/50 relative overflow-hidden">
        <WavePattern color="#0E6B64" opacity={0.1} direction="up" className="absolute inset-0" />
        <GeometricPattern variant="dots" color="#F5A623" opacity={0.08} className="absolute inset-0" />
        <motion.div 
          className="absolute -left-20 top-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "92%", label: "Graduate Employment Rate" },
              { number: "15+", label: "Career Programs" },
              { number: "2500+", label: "Successful Alumni" },
              { number: "30+", label: "Industry Partners" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-display">{stat.number}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <GradientMesh colors={["#0E6B64", "#F5A623", "#ffffff"]} className="absolute inset-0" />
        <FloatingParticles count={25} colors={["#0E6B64", "#F5A623", "#ffffff"]} className="absolute inset-0" />
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-10"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 max-w-2xl mx-auto space-y-8"
            >
              <h2 className="text-3xl md:text-5xl font-bold font-display text-white">Ready to Start Your Journey?</h2>
              <p className="text-lg text-white/80">
                Apply today and take the first step towards a rewarding career. Our admissions team is here to guide you.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/contact">
                  <button className="px-8 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 hover:shadow-lg transition-all transform hover:-translate-y-1">
                    Apply Now
                  </button>
                </Link>
                <Link href="/about">
                  <button className="px-8 py-4 bg-transparent border-2 border-white/20 text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                    Learn More
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

const programs = [
  { 
    id: "healthcare", 
    title: "Healthcare", 
    desc: "Train for vital roles in patient care and medical administration.",
    icon: <Users size={24} />
  },
  { 
    id: "business", 
    title: "Business", 
    desc: "Develop leadership skills and business acumen for the corporate world.",
    icon: <Building2 size={24} />
  },
  { 
    id: "massage-therapy", 
    title: "Massage Therapy", 
    desc: "Master therapeutic techniques for a hands-on career in wellness.",
    icon: <BookOpen size={24} />
  },
  { 
    id: "tech", 
    title: "Information Technology", 
    desc: "Gain cutting-edge skills for the digital economy.",
    icon: <Trophy size={24} />
  }
];
