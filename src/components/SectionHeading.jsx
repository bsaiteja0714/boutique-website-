import { motion } from 'framer-motion';

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
  className = ''
}) {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`flex flex-col mb-12 md:mb-16 ${alignmentClass[align]} ${className}`}
    >
      {subtitle && (
        <span className={`text-xs md:text-sm tracking-[0.25em] uppercase mb-3 font-semibold font-sans ${
          light ? 'text-accent-champagne/80' : 'text-secondary'
        }`}>
          {subtitle}
        </span>
      )}
      
      <h2 className={`font-serif text-3xl md:text-5xl leading-tight font-light relative pb-6 ${
        light ? 'text-bg-ivory' : 'text-primary'
      }`}>
        {title}
        
        {/* Elegant Gold Divider */}
        <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[1.5px] ${
          light ? 'bg-accent-champagne/40' : 'bg-secondary'
        }`} 
        style={{
          left: align === 'center' ? '50%' : align === 'left' ? '0' : '100%',
          transform: align === 'center' ? 'translateX(-50%)' : align === 'left' ? 'none' : 'translateX(-100%)'
        }}
        />
      </h2>
    </motion.div>
  );
}
