import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowDown } from "lucide-react";
import { Language, translations } from "../lib/translations";
import { TabType } from "../App";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface HeroProps {
  language: Language;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function Hero({ language, activeTab, onTabChange }: HeroProps) {
  const t = translations[language].hero;
  const [scrollOpacity, setScrollOpacity] = useState(1);
  const [scrollY, setScrollY] = useState(0);
  const [arrowVisible, setArrowVisible] = useState(false);

  useEffect(() => {
    // Show arrow after 2 seconds
    const timer = setTimeout(() => {
      setArrowVisible(true);
    }, 2000);

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrollY(scrollPosition);
      const heroHeight = window.innerHeight;
      const opacity = Math.max(0, 1 - scrollPosition / (heroHeight * 0.7));
      setScrollOpacity(opacity);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleScrollDown = () => {
    const contentElement = document.getElementById('content');
    if (contentElement) {
      contentElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      // Fallback if content element not found
      const heroHeight = window.innerHeight;
      window.scrollTo({
        top: heroHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.div 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1760446071403-61614217eeae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwZW50cmFuY2UlMjBtb3VudGFpbnxlbnwxfHx8fDE3NjM5MzM5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cave entrance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/70" />
      </div>
      
      <motion.div 
        className="relative z-10 text-center text-white px-4 max-w-4xl"
        style={{ opacity: scrollOpacity }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1 
          className="mb-4 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {t.title}
        </motion.h1>
        <motion.p 
          className="text-lg md:text-2xl mb-4 md:mb-6 text-slate-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {t.subtitle}
        </motion.p>
        <motion.p 
          className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {t.description}
        </motion.p>
      </motion.div>

      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer bg-transparent border-none p-2 group"
        style={{ opacity: scrollOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: arrowVisible ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-8 text-white group-hover:text-amber-400 transition-colors duration-300" />
        </motion.div>
      </motion.button>
    </motion.div>
  );
}