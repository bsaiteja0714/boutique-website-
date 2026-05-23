import { motion } from 'framer-motion';

export default function GalleryGrid({ items, onItemClick }) {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      className="masonry-grid gap-6 md:gap-8"
    >
      {items.map((item, index) => (
        <motion.div
          key={item.id || index}
          variants={itemVariants}
          onClick={() => onItemClick && onItemClick(index)}
          className="group relative cursor-pointer overflow-hidden border border-secondary/15 aspect-[3/4] bg-bg-ivory"
        >
          {/* Image */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Luxury Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
            <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-accent-champagne/90 mb-1.5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
              {item.category}
            </span>
            
            <h4 className="font-serif text-xl text-bg-ivory font-light mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
              {item.title}
            </h4>

            {item.price && (
              <span className="font-sans text-xs tracking-wider text-secondary font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                {item.price}
              </span>
            )}
            
            {/* Fine gold border highlight */}
            <div className="absolute inset-4 border border-secondary/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-150" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
