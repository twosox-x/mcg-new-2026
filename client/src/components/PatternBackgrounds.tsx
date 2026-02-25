import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface GeometricPatternProps {
  className?: string;
  variant?: "dots" | "hexagons" | "triangles" | "squares";
  color?: string;
  opacity?: number;
  animated?: boolean;
}

export function GeometricPattern({ 
  className = "", 
  variant = "dots", 
  color = "#0E6B64",
  opacity = 0.1,
  animated = true 
}: GeometricPatternProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -10]); // Reduced from -50 to -10
  
  const generatePatternSVG = () => {
    switch (variant) {
      case "dots":
        return `<svg width="60" height="60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="2" fill="${color}" opacity="${opacity}" /></svg>`;
      case "hexagons":
        return `<svg width="60" height="52" xmlns="http://www.w3.org/2000/svg"><polygon points="30,2 52,15 52,37 30,50 8,37 8,15" fill="none" stroke="${color}" stroke-width="1" opacity="${opacity}" /></svg>`;
      case "triangles":
        return `<svg width="60" height="60" xmlns="http://www.w3.org/2000/svg"><polygon points="30,10 50,50 10,50" fill="none" stroke="${color}" stroke-width="1" opacity="${opacity}" /></svg>`;
      case "squares":
        return `<svg width="40" height="40" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="30" height="30" fill="none" stroke="${color}" stroke-width="1" opacity="${opacity}" /></svg>`;
      default:
        return "";
    }
  };

  const patternStyle = {
    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(generatePatternSVG())}")`,
    backgroundSize: variant === "squares" ? "40px 40px" : "60px 60px",
  };

  return (
    <motion.div
      style={{ 
        ...patternStyle,
        y: animated ? y : 0
      }}
      className={`absolute inset-0 ${className}`}
    />
  );
}

interface FloatingParticlesProps {
  count?: number;
  className?: string;
  colors?: string[];
}

export function FloatingParticles({ 
  count = 20, 
  className = "",
  colors = ["#0E6B64", "#F5A623", "#ffffff"]
}: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    color: string;
    duration: number;
    delay: number;
  }>>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5, // Smaller particles: 0.5-2.5px instead of 1-5px
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 30 + 20, // Slower: 20-50s instead of 10-30s
        delay: Math.random() * 10, // More spread out delays
      }))
    );
  }, [count, colors]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            backgroundColor: particle.color,
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: ["0%", "100%"],
            x: ["0%", `${Math.random() * 5 - 2.5}%`], // Much less horizontal movement
            opacity: [0, 0.3, 0.3, 0], // Lower max opacity
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

interface GradientMeshProps {
  className?: string;
  colors?: string[];
  animated?: boolean;
}

export function GradientMesh({ 
  className = "",
  colors = ["#0E6B64", "#F5A623", "#ffffff"],
  animated = true
}: GradientMeshProps) {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        style={{ rotate: animated ? rotate : 0, scale: animated ? scale : 1 }}
        className="absolute inset-0"
        animate={animated ? {
          background: [
            `radial-gradient(circle at 20% 50%, ${colors[0]}20 0%, transparent 50%)`,
            `radial-gradient(circle at 80% 50%, ${colors[1]}20 0%, transparent 50%)`,
            `radial-gradient(circle at 50% 20%, ${colors[2]}20 0%, transparent 50%)`,
            `radial-gradient(circle at 20% 50%, ${colors[0]}20 0%, transparent 50%)`,
          ],
        } : {}}
        transition={animated ? {
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        } : {}}
      />
      <motion.div
        style={{ rotate: animated ? -rotate : 0 }}
        className="absolute inset-0"
        animate={animated ? {
          background: [
            `radial-gradient(circle at 80% 80%, ${colors[1]}15 0%, transparent 40%)`,
            `radial-gradient(circle at 20% 20%, ${colors[2]}15 0%, transparent 40%)`,
            `radial-gradient(circle at 50% 50%, ${colors[0]}15 0%, transparent 40%)`,
            `radial-gradient(circle at 80% 80%, ${colors[1]}15 0%, transparent 40%)`,
          ],
        } : {}}
        transition={animated ? {
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        } : {}}
      />
    </div>
  );
}

interface WavePatternProps {
  className?: string;
  color?: string;
  opacity?: number;
  direction?: "up" | "down";
}

export function WavePattern({ 
  className = "",
  color = "#0E6B64",
  opacity = 0.1,
  direction = "up"
}: WavePatternProps) {
  return (
    <div className={`absolute inset-x-0 ${direction === "up" ? "bottom-0" : "top-0"} ${className}`}>
      <svg
        viewBox="0 0 1440 320"
        className={`w-full ${direction === "up" ? "" : "rotate-180"}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          fill={color}
          fillOpacity={opacity}
          animate={{
            d: [
              "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,90.7C672,85,768,107,864,106.7C960,107,1056,85,1152,74.7C1248,64,1344,64,1392,64L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </svg>
    </div>
  );
}
