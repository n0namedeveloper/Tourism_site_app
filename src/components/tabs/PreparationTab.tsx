import { Flashlight, Shirt, Footprints, Backpack, HardHat, AlertTriangle } from "lucide-react";
import { Language, translations } from "../../lib/translations";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { motion } from "framer-motion";

interface PreparationTabProps {
  language: Language;
}

export function PreparationTab({ language }: PreparationTabProps) {
  const t = translations[language].preparation;

  const equipment = [
    {
      icon: HardHat,
      title: t.helmet,
      description: t.helmetDesc
    },
    {
      icon: Flashlight,
      title: t.flashlight,
      description: t.flashlightDesc
    },
    {
      icon: Footprints,
      title: t.boots,
      description: t.bootsDesc
    },
    {
      icon: Shirt,
      title: t.clothing,
      description: t.clothingDesc
    },
    {
      icon: Backpack,
      title: t.backpack,
      description: t.backpackDesc
    }
  ];

  const safetyRules = [
    t.rule1,
    t.rule2,
    t.rule3,
    t.rule4,
    t.rule5,
    t.rule6
  ];

  const transportOptions = [
    { emoji: "🚗", title: t.byCar, desc: t.byCarDesc },
    { emoji: "🚌", title: t.publicTransport, desc: t.publicTransportDesc },
    { emoji: "🥾", title: t.onFoot, desc: t.onFootDesc }
  ];

  return (
    <div className="space-y-4 md:space-y-6 pt-8 md:pt-12">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mb-2 text-slate-900 px-4">{t.title}</h2>
        <p className="text-sm md:text-base text-slate-600 max-w-3xl mx-auto px-4">
          {t.subtitle}
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6 px-4">
        <motion.div 
          className="bg-white p-4 md:p-5 rounded-xl shadow-md"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -2 }}
        >
          <h3 className="mb-4 text-slate-900">{t.equipmentTitle}</h3>
          <div className="space-y-3">
            {equipment.map((item, index) => (
              <motion.div 
                key={index} 
                className="flex gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <div className="flex-shrink-0">
                  <motion.div 
                    className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="size-5 text-amber-600" />
                  </motion.div>
                </div>
                <div>
                  <h4 className="mb-0.5 text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="bg-white p-4 md:p-5 rounded-xl shadow-md"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -2 }}
        >
          <h3 className="mb-4 text-slate-900">{t.safetyTitle}</h3>
          <motion.div 
            className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-lg mb-3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex gap-2">
              <AlertTriangle className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="mb-1 text-amber-900">{t.important}</h4>
                <p className="text-sm text-amber-800">
                  {t.importantText}
                </p>
              </div>
            </div>
          </motion.div>
          <ul className="space-y-1.5">
            {safetyRules.map((rule, index) => (
              <motion.li 
                key={index} 
                className="flex gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
              >
                <span className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-green-600 mt-0.5 text-xs">
                  ✓
                </span>
                <span className="text-sm text-slate-700">{rule}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div 
        className="bg-white p-4 md:p-5 rounded-xl shadow-md mx-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        whileHover={{ y: -2 }}
      >
        <h3 className="mb-4 text-slate-900 text-center">{t.howToGetTitle}</h3>
        
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1603475429038-44361bcde123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMHRyYWlsfGVufDF8fHx8MTc2Mzg5NjYzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Mountain trail"
              className="w-full h-32 md:h-40 object-cover rounded-lg"
            />
          </motion.div>
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="text-sm text-slate-600">
              {t.routeDesc}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {transportOptions.map((option, index) => (
            <motion.div
              key={index}
              className="text-center p-3 bg-slate-50 rounded-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -5, backgroundColor: "rgb(254 243 199)" }}
            >
              <motion.div 
                className="mb-2 text-3xl"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
              >
                {option.emoji}
              </motion.div>
              <h4 className="mb-1 text-slate-900">{option.title}</h4>
              <p className="text-sm text-slate-600">{option.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}