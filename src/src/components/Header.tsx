import { Mountain, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Language, translations } from "../lib/translations";
import { TabType } from "../App";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function Header({ language, onLanguageChange, activeTab, onTabChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu when tab changes
  const handleTabChange = (tab: TabType) => {
    onTabChange(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? "bg-slate-900/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div 
            className="flex items-center gap-2 text-white"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Mountain className="size-6 md:size-8" />
            <span className="text-sm md:text-base">Jaskyňa Zlá diera</span>
          </motion.div>

          <div className="flex items-center gap-4 md:gap-8">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {[
                { id: 'description', label: t.description },
                { id: 'gallery', label: t.gallery },
                { id: 'preparation', label: t.preparation },
                { id: 'booking', label: t.booking },
                { id: 'contact', label: t.contact }
              ].map((tab, index) => (
                <motion.button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id as TabType)}
                  className={`text-white transition-colors ${
                    activeTab === tab.id ? 'text-amber-400' : 'hover:text-amber-400'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </nav>

            {/* Language Switcher */}
            <div className="flex items-center gap-2">
              <motion.button
                onClick={() => onLanguageChange('en')}
                className={`px-2 md:px-3 py-1.5 rounded transition-colors text-sm ${
                  language === 'en'
                    ? 'bg-amber-500 text-slate-900'
                    : 'text-white hover:bg-slate-800'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                EN
              </motion.button>
              <motion.button
                onClick={() => onLanguageChange('sk')}
                className={`px-2 md:px-3 py-1.5 rounded transition-colors text-sm ${
                  language === 'sk'
                    ? 'bg-amber-500 text-slate-900'
                    : 'text-white hover:bg-slate-800'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                SK
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ top: '64px' }}
            />
            
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-slate-900/98 backdrop-blur-sm border-t border-slate-700 overflow-hidden"
            >
              <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
                {[
                  { id: 'description', label: t.description },
                  { id: 'gallery', label: t.gallery },
                  { id: 'preparation', label: t.preparation },
                  { id: 'booking', label: t.booking },
                  { id: 'contact', label: t.contact }
                ].map((tab, index) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id as TabType)}
                    className={`text-left py-3 px-4 rounded-lg transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-amber-500 text-slate-900' 
                        : 'text-white hover:bg-slate-800'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
