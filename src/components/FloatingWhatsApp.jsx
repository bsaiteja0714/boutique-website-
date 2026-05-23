import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const phoneNumber = '919876543210'; // Professional placeholder number
  const message = encodeURIComponent('Hello Saanjya Fashion, I would like to schedule a personal bridal design consultation.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 bg-primary border border-secondary/40 text-bg-ivory hover:text-secondary p-3.5 md:p-4 rounded-full shadow-2xl hover:bg-maroon-hover transition-all duration-300 pointer-events-auto"
        title="Consult on WhatsApp"
      >
        {/* Animated outer ring */}
        <span className="absolute inset-0 rounded-full border border-secondary opacity-60 group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

        {/* Hover label */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap font-sans text-xs tracking-widest uppercase font-semibold group-hover:max-w-xs transition-all duration-500 ease-in-out">
          Consult Designer
        </span>

        {/* Custom luxury colored icon */}
        <MessageCircle className="w-6 h-6 stroke-[1.5] text-secondary group-hover:scale-110 transition-transform duration-300" />
      </a>
    </motion.div>
  );
}
