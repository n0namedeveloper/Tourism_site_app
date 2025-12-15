import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Language, translations } from "../../lib/translations";
import { motion } from "framer-motion";

interface GalleryTabProps {
  language: Language;
}

export function GalleryTab({ language }: GalleryTabProps) {
  const t = translations[language].gallery;

  const images = [
    {
      src: "https://images.unsplash.com/photo-1667335630390-62687b685013?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwZXhwbG9yYXRpb24lMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzOTMzOTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Cave exploration",
      title: t.img1
    },
    {
      src: "https://images.unsplash.com/photo-1760119547291-10a79d1fa187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW1lc3RvbmUlMjBjYXZlJTIwZm9ybWF0aW9ufGVufDF8fHx8MTc2MzkzMzk2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Limestone formations",
      title: t.img2
    },
    {
      src: "https://images.unsplash.com/photo-1603475429038-44361bcde123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMHRyYWlsfGVufDF8fHx8MTc2Mzg5NjYzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Mountain trail",
      title: t.img3
    },
    {
      src: "https://images.unsplash.com/photo-1714828180412-063a6eab7bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwaW50ZXJpb3IlMjBzdGFsYWN0aXRlc3xlbnwxfHx8fDE3NjM5MzM5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Stalactites",
      title: t.img4
    },
    {
      src: "https://images.unsplash.com/photo-1760446071403-61614217eeae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZlJTIwZW50cmFuY2UlMjBtb3VudGFpbnxlbnwxfHx8fDE3NjM5MzM5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Cave entrance",
      title: t.img5
    },
    {
      src: "https://images.unsplash.com/photo-1601270912254-82760d9dbb06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBlcXVpcG1lbnQlMjBnZWFyfGVufDF8fHx8MTc2MzkzMzk2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Equipment",
      title: t.img6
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
        {images.map((image, index) => (
          <motion.div
            key={index}
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <ImageWithFallback
              src={image.src}
              alt={image.alt}
              className="w-full h-48 md:h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
            />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              <p className="text-white p-4 md:p-6 text-sm md:text-base">{image.title}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}