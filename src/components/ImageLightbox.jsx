import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageLightbox({
  isOpen,
  items = [],
  currentIndex = 0,
  onClose,
  setCurrentIndex
}) {
  // Handle keyboard events
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Disable body scroll when open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex, items]);

  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 backdrop-blur-md p-4"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-bg-ivory hover:text-secondary p-2 transition-colors z-50 cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Navigation - Left */}
        <button
          onClick={handlePrev}
          className="absolute left-4 md:left-8 text-bg-ivory/70 hover:text-secondary p-3 transition-colors z-40 cursor-pointer"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-10 h-10" />
        </button>

        {/* Navigation - Right */}
        <button
          onClick={handleNext}
          className="absolute right-4 md:right-8 text-bg-ivory/70 hover:text-secondary p-3 transition-colors z-40 cursor-pointer"
          aria-label="Next Image"
        >
          <ChevronRight className="w-10 h-10" />
        </button>

        {/* Main Content Area */}
        <div className="flex flex-col items-center justify-center max-w-5xl max-h-[85vh] w-full relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative flex flex-col items-center"
          >
            {/* Image */}
            <img
              src={currentItem.image}
              alt={currentItem.title}
              className="max-h-[70vh] max-w-full object-contain border border-secondary/15 shadow-2xl"
            />

            {/* Labels */}
            <div className="text-center mt-4 text-bg-ivory">
              {currentItem.category && (
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-accent-champagne/80">
                  {currentItem.category}
                </span>
              )}
              <h3 className="font-serif text-xl md:text-2xl font-light mt-1 text-bg-ivory">
                {currentItem.title}
              </h3>
              {currentItem.description && (
                <p className="font-sans text-xs text-bg-ivory/70 max-w-md mt-2">
                  {currentItem.description}
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Indicator Counter */}
        <div className="absolute bottom-6 font-sans text-xs tracking-widest text-accent-champagne/60">
          {currentIndex + 1} / {items.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
