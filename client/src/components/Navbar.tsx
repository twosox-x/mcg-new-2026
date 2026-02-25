import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@assets/Logo_1771574218894.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const [isDarkBackground, setIsDarkBackground] = useState(false);
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const detectBackground = () => {
      if (!navbarRef.current) return;
      
      const navbar = navbarRef.current;
      const rect = navbar.getBoundingClientRect();
      
      // Special handling for graduation page
      if (location === '/graduation') {
        // On graduation page, start with white text, only change when scrolled
        setIsDarkBackground(!scrolled);
        return;
      }
      
      // Check elements directly below the navbar
      const elementsBelow = document.elementsFromPoint(
        rect.left + rect.width / 2,
        rect.bottom + 1
      );
      
      let hasDarkBackground = false;
      
      for (const element of elementsBelow) {
        if (element === navbar) continue;
        
        const styles = window.getComputedStyle(element);
        const bgColor = styles.backgroundColor;
        
        // Check if background is dark (green, dark blue, etc.)
        if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
          // Convert rgb to hex for easier comparison
          const rgb = bgColor.match(/\d+/g);
          if (rgb && rgb.length >= 3) {
            const r = parseInt(rgb[0]);
            const g = parseInt(rgb[1]);
            const b = parseInt(rgb[2]);
            
            // Calculate luminance (perceived brightness)
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            
            // If luminance is low (< 0.5), it's a dark background
            hasDarkBackground = luminance < 0.5;
            
            // Special check for green backgrounds (common in this site)
            if (g > r && g > b && g > 100) {
              hasDarkBackground = true;
            }
          }
        }
        
        // Check for specific classes that indicate dark backgrounds
        if (element.classList.contains('bg-primary') || 
            element.classList.contains('bg-secondary') ||
            element.classList.contains('text-white')) {
          hasDarkBackground = true;
        }
        
        // Check for gradient backgrounds
        const backgroundImage = styles.backgroundImage;
        if (backgroundImage && backgroundImage.includes('gradient')) {
          hasDarkBackground = true;
        }
      }
      
      setIsDarkBackground(hasDarkBackground);
    };

    detectBackground();
    
    // Re-detect on scroll
    const handleScrollDetection = () => {
      detectBackground();
    };
    
    window.addEventListener('scroll', handleScrollDetection);
    window.addEventListener('resize', handleScrollDetection);
    
    return () => {
      window.removeEventListener('scroll', handleScrollDetection);
      window.removeEventListener('resize', handleScrollDetection);
    };
  }, [location, scrolled]); // Add scrolled dependency

  const getTextColorClass = (isActive: boolean = false) => {
    if (isActive) {
      return isDarkBackground ? "text-accent" : "text-primary";
    }
    return isDarkBackground ? "text-white hover:text-accent" : "text-gray-600 hover:text-primary";
  };

  const getButtonClass = () => {
    return isDarkBackground 
      ? "px-5 py-2.5 bg-accent text-white text-sm font-semibold rounded-lg shadow-lg shadow-accent/20 hover:bg-accent/90 hover:-translate-y-0.5 transition-all"
      : "px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 hover:-translate-y-0.5 transition-all";
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/programs", label: "Programs" },
    { href: "/about", label: "About Us" },
    { href: "/graduation", label: "Graduation" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      ref={navbarRef}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <img 
              src={logo} 
              alt="MCG Career College" 
              className="h-10 md:h-12 w-auto object-contain transition-all duration-300"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={`text-sm font-medium tracking-wide cursor-pointer transition-colors relative group ${getTextColorClass(location === link.href)}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  location === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </span>
            </Link>
          ))}
          <Link href="/contact">
            <button className={getButtonClass()}>
              Apply Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            isDarkBackground && !scrolled ? "text-white" : "text-primary"
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 md:hidden flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className="block text-lg font-medium text-gray-800 py-2 border-b border-gray-100 cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <button 
                className="w-full mt-4 py-3 bg-primary text-white font-bold rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                Apply Now
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
