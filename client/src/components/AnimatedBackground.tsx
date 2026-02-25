import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { GeometricPattern, FloatingParticles, GradientMesh } from "@/components/PatternBackgrounds";

export function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setTargetPosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15, // Reduced from 40 to 15
        y: (e.clientY / window.innerHeight - 0.5) * 15, // Reduced from 40 to 15
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth mouse following with easing
  useEffect(() => {
    const interval = setInterval(() => {
      setMousePosition(prev => ({
        x: prev.x + (targetPosition.x - prev.x) * 0.1, // Smooth easing
        y: prev.y + (targetPosition.y - prev.y) * 0.1, // Smooth easing
      }));
    }, 16); // ~60fps
    return () => clearInterval(interval);
  }, [targetPosition]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-white">
      {/* Enhanced Background Layers */}
      <GradientMesh colors={["#0E6B64", "#F5A623", "#ffffff"]} animated={true} />
      <GeometricPattern variant="dots" color="#0E6B64" opacity={0.03} animated={true} className="absolute inset-0" />
      <FloatingParticles count={15} colors={["#0E6B64", "#F5A623", "#ffffff"]} className="absolute inset-0" />
      {/* Enhanced Dynamic Blobs */}
      <motion.div
        style={{ y: y1, x: mousePosition.x * 0.3, rotate }} // Reduced mouse influence
        className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-[#0E6B64]/10 to-[#F5A623]/5 blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          borderRadius: ["40%", "60%", "40%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        style={{ y: y2, x: -mousePosition.x * 0.3, rotate: -rotate }} // Reduced mouse influence
        className="absolute bottom-[-10%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tl from-[#F5A623]/10 to-[#0E6B64]/5 blur-[150px]"
        animate={{
          scale: [1, 1.3, 1],
          borderRadius: ["60%", "40%", "60%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Enhanced Floating Elements */}
      <motion.div
        style={{ x: mousePosition.x * 0.1, y: mousePosition.y * 0.1 }} // Much reduced influence
        className="absolute top-[30%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-r from-[#0E6B64]/5 to-transparent blur-[100px]"
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Geometric Floating Shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute w-4 h-4 bg-gradient-to-br from-[#0E6B64]/10 to-[#F5A623]/10"
          style={{
            clipPath: i % 3 === 0 ? "polygon(50% 0%, 0% 100%, 100% 100%)" : 
                      i % 3 === 1 ? "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" :
                      "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
          }}
          initial={{ 
            x: Math.random() * 100 + "vw", 
            y: Math.random() * 100 + "vh",
            rotate: Math.random() * 360
          }}
          animate={{
            y: ["-10vh", "110vh"],
            rotate: [0, 360],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: 25 + Math.random() * 15,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear",
          }}
        />
      ))}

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
      
      {/* Enhanced Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `
            linear-gradient(45deg, #0E6B64 1px, transparent 1px),
            linear-gradient(-45deg, #F5A623 1px, transparent 1px),
            linear-gradient(#0E6B64 1px, transparent 1px), 
            linear-gradient(90deg, #0E6B64 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 150px 150px, 80px 80px, 120px 120px' 
        }} 
      />
    </div>
  );
}
