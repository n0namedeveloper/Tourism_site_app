import { ImageWithFallback } from "../figma/ImageWithFallback";
import { MapPin, Clock, Mountain, ThermometerSnowflake } from "lucide-react";
import { Language, translations } from "../../lib/translations";
import { motion } from "framer-motion";

interface DescriptionTabProps {
  language: Language;
}

export function DescriptionTab({ language }: DescriptionTabProps) {
  const t = translations[language].about;

  const infoCards = [
    {
      icon: MapPin,
      title: t.location,
      text: t.locationText,
      color: "amber"
    },
    {
      icon: Clock,
      title: t.duration,
      text: t.durationText,
      color: "amber"
    },
    {
      icon: Mountain,
      title: t.difficulty,
      text: t.difficultyText,
      color: "amber"
    },
    {
      icon: ThermometerSnowflake,
      title: t.temperature,
      text: t.temperatureText,
      color: "amber"
    }
  ];

  return (
    <div className="space-y-8">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mb-3 text-slate-900">{t.title}</h2>
        <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto px-4">
          {t.subtitle}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center px-4">
        <motion.div 
          className="order-2 md:order-1"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="mb-4 text-slate-900">{t.historyTitle}</h3>
          <div className="space-y-3">
            <motion.p 
              className="text-slate-600"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {t.historyP1}
            </motion.p>
            <motion.p 
              className="text-slate-600"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {t.historyP2}
            </motion.p>
            <motion.p 
              className="text-slate-600"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {t.historyP3}
            </motion.p>
          </div>
        </motion.div>
        <motion.div 
          className="order-1 md:order-2"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1714828180412-063a6eab7bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwaW50ZXJpb3IlMjBzdGFsYWN0aXRlc3xlbnwxfHx8fDE3NjM5MzM5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Cave interior"
            className="w-full h-[250px] md:h-[300px] object-cover rounded-xl shadow-xl"
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {infoCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              className="bg-white p-4 md:p-5 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-center mb-3">
                <motion.div 
                  className="w-12 h-12 md:w-14 md:h-14 bg-amber-100 rounded-full flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="size-6 md:size-7 text-amber-600" />
                </motion.div>
              </div>
              <h4 className="mb-2 text-slate-900">{card.title}</h4>
              <p className="text-sm md:text-base text-slate-600">{card.text}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}