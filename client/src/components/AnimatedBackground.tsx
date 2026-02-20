import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-white">
      {/* Dynamic Floating Blobs */}
      <motion.div
        style={{ y: y1, x: mousePosition.x, rotate }}
        className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#0E6B64]/5 blur-[100px]"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        style={{ y: y2, x: -mousePosition.x }}
        className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#F5A623]/5 blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        style={{ x: mousePosition.x * 0.5, y: mousePosition.y * 0.5 }}
        className="absolute top-[30%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-[#0E6B64]/3 blur-[80px]"
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Geometric Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#0E6B64]/10"
          initial={{ 
            x: Math.random() * 100 + "vw", 
            y: Math.random() * 100 + "vh" 
          }}
          animate={{
            y: ["-10vh", "110vh"],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear",
          }}
        />
      ))}
      
      {/* Refined Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]" 
        style={{ 
          backgroundImage: `linear-gradient(#0E6B64 1px, transparent 1px), linear-gradient(90deg, #0E6B64 1px, transparent 1px)`,
          backgroundSize: '100px 100px' 
        }} 
      />
    </div>
  );
}
