import { Mail, Phone, MapPin, Calendar, ExternalLink } from "lucide-react";
import { Language, translations } from "../../lib/translations";
import { motion } from "framer-motion";

interface ContactTabProps {
  language: Language;
}

export function ContactTab({ language }: ContactTabProps) {
  const t = translations[language].contact;

  const contactItems = [
    {
      icon: Mail,
      title: t.email,
      content: "info@zladiera.sk",
      href: "mailto:info@zladiera.sk"
    },
    {
      icon: Phone,
      title: t.phone,
      content: "+421 123 456 789",
      href: "tel:+421123456789"
    },
    {
      icon: MapPin,
      title: t.address,
      content: t.addressText,
      href: null
    },
    {
      icon: Calendar,
      title: t.season,
      content: t.seasonText,
      href: null
    }
  ];

  const infoItems = [
    { label: t.price, text: t.priceText },
    { label: t.duration, text: t.durationText },
    { label: t.minAge, text: t.minAgeText },
    { label: t.fitnessLevel, text: t.fitnessLevelText }
  ];

  return (
    <div className="space-y-8">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mb-3 text-slate-900 px-4">{t.title}</h2>
        <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto px-4">
          {t.subtitle}
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-4 md:gap-6 px-4 max-w-7xl mx-auto">
        <motion.div 
          className="bg-white p-4 md:p-6 rounded-xl shadow-md h-full"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -2 }}
        >
          <h3 className="mb-6 text-slate-900">{t.contactInfo}</h3>
          <div className="space-y-4">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={index}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex-shrink-0">
                    <motion.div 
                      className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="size-6 text-amber-600" />
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="mb-1 text-slate-900">{item.title}</h4>
                    {item.href ? (
                      <motion.a 
                        href={item.href} 
                        className="text-amber-600 hover:text-amber-700 transition-colors text-sm md:text-base"
                        whileHover={{ x: 3 }}
                      >
                        {item.content}
                      </motion.a>
                    ) : (
                      <p className="text-sm md:text-base text-slate-600" style={{ whiteSpace: 'pre-line' }}>
                        {item.content}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div 
          className="bg-white p-4 md:p-6 rounded-xl shadow-md h-full"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -2 }}
        >
          <h3 className="mb-6 text-slate-900">{t.usefulInfo}</h3>
          <div className="space-y-4">
            {infoItems.map((item, index) => (
              <motion.div 
                key={index}
                className={index < infoItems.length - 1 ? "pb-4 border-b border-slate-200" : ""}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <h4 className="mb-2 text-amber-600">{item.label}</h4>
                <p className="text-sm md:text-base text-slate-700">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="text-center pt-6 border-t border-slate-200 mx-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <p className="text-sm md:text-base text-slate-500">
          {t.copyright}
        </p>
      </motion.div>
    </div>
  );
}