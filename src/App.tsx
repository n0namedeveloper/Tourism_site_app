import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TabsContent } from "./components/TabsContent";
import { ScrollToTop } from "./components/ScrollToTop";
import { useState, useEffect, useRef } from "react";
import { Language } from "./lib/translations";
import { AnimatePresence } from "motion/react";

export type TabType = 'description' | 'gallery' | 'preparation' | 'contact' | 'booking';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<TabType>('description');
  const isScrollingRef = useRef(false);

  // Smooth scroll animation function
  const smoothScrollTo = (targetY: number, duration: number = 1000) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();

    const easeInOutCubic = (t: number): number => {
      return t < 0.5 
        ? 4 * t * t * t 
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = easeInOutCubic(progress);
      
      window.scrollTo(0, startY + distance * easeProgress);

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        isScrollingRef.current = false;
      }
    };

    requestAnimationFrame(animateScroll);
  };

  useEffect(() => {
    let animationFrameId: number | null = null;
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let isAnimating = false;

    const smoothScroll = () => {
      const diff = targetScrollY - currentScrollY;
      const delta = diff * 0.1; // Smoothing factor

      if (Math.abs(diff) > 0.5) {
        currentScrollY += delta;
        window.scrollTo(0, currentScrollY);
        animationFrameId = requestAnimationFrame(smoothScroll);
      } else {
        currentScrollY = targetScrollY;
        window.scrollTo(0, currentScrollY);
        isAnimating = false;
        animationFrameId = null;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const heroHeight = window.innerHeight;
      const currentScroll = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const isOnHero = currentScroll < heroHeight * 0.5;
      const isAtContentTop = currentScroll >= heroHeight * 0.5 && currentScroll < heroHeight + 50;
      if (e.deltaY > 0 && isOnHero) {
        e.preventDefault();
        if (isScrollingRef.current) return;
        isScrollingRef.current = true;
        smoothScrollTo(heroHeight, 800);
        return;
      }
	  
      if (e.deltaY < 0 && isAtContentTop) {
        e.preventDefault();
        if (isScrollingRef.current) return;
        isScrollingRef.current = true;
        smoothScrollTo(0, 800);
        return;
      }

      e.preventDefault();
      
      const scrollAmount = e.deltaY * 2.5; 
      targetScrollY = Math.max(
        heroHeight,
        Math.min(
          documentHeight - windowHeight,
          targetScrollY + scrollAmount
        )
      );

      if (!isAnimating) {
        isAnimating = true;
        currentScrollY = window.scrollY;
        smoothScroll();
      }
    };


    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);


  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    
  
    setTimeout(() => {
      const heroHeight = window.innerHeight;
      if (window.scrollY < heroHeight / 2) {

        window.scrollTo({
          top: heroHeight,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  return (
    <div className="bg-slate-50">
      <Header 
        language={language} 
        onLanguageChange={setLanguage}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      <AnimatePresence mode="wait">
        <Hero 
          key={`hero-${language}`}
          language={language}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <TabsContent 
          key={`tabs-${language}`}
          language={language} 
          activeTab={activeTab} 
        />
      </AnimatePresence>
      <ScrollToTop />
    </div>
  );
}