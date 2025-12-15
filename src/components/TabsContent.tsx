import { Language } from "../lib/translations";
import { TabType } from "../App";
import { DescriptionTab } from "./tabs/DescriptionTab";
import { GalleryTab } from "./tabs/GalleryTab";
import { PreparationTab } from "./tabs/PreparationTab";
import { ContactTab } from "./tabs/ContactTab";
import { BookingTab } from "./tabs/BookingTab";
import { motion, AnimatePresence } from "motion/react";

interface TabsContentProps {
  language: Language;
  activeTab: TabType;
}

export function TabsContent({ language, activeTab }: TabsContentProps) {
  return (
    <motion.div 
      id="content" 
      className="min-h-screen bg-slate-50 flex items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="container mx-auto py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'description' && <DescriptionTab language={language} />}
              {activeTab === 'gallery' && <GalleryTab language={language} />}
              {activeTab === 'preparation' && <PreparationTab language={language} />}
              {activeTab === 'contact' && <ContactTab language={language} />}
              {activeTab === 'booking' && <BookingTab language={language} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}