import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({
  title,
  image,
  description,
  link,
  actionText = 'Explore Couture',
  badge
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden bg-white border border-secondary/10 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-500"
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[4/5] bg-bg-ivory">
        {badge && (
          <span className="absolute top-4 left-4 z-10 bg-primary text-accent-champagne text-[10px] tracking-widest uppercase py-1.5 px-3.5 border border-secondary/30">
            {badge}
          </span>
        )}
        
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Editorial overlay on hover */}
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-bg-ivory/40">
        <div>
          <h3 className="font-serif text-xl md:text-2xl text-primary font-medium mb-2.5">
            {title}
          </h3>
          <p className="font-sans text-sm text-dark-text/70 leading-relaxed mb-6">
            {description}
          </p>
        </div>
        
        <Link 
          to={link}
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-secondary hover:text-primary transition-colors duration-300 group/btn"
        >
          {actionText}
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
        </Link>
      </div>

      {/* Decorative Gold Border Line at the bottom */}
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-secondary group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}
