import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import GalleryGrid from '../components/GalleryGrid';
import ImageLightbox from '../components/ImageLightbox';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filterOptions = ['All', 'Lehengas', 'Gowns', 'Blouses', 'Maggam Work'];

  const galleryItems = [
    {
      id: 1,
      title: 'Crimson Velvet Bridal Zardozi',
      category: 'Lehengas',
      image: '/bridal_lehenga.png',
      description: 'Heavy traditional bridal lehenga crafted over 120 hours of zardozi frame-stitching.'
    },
    {
      id: 2,
      title: 'Grace French Lace Gown',
      category: 'Gowns',
      image: '/gown_grace.png',
      description: 'Classic off-shoulder lace wedding gown with tiered silk tulle backing.'
    },
    {
      id: 3,
      title: 'Gold Peacock Motif Blouse',
      category: 'Blouses',
      image: '/blouse_peacock.png',
      description: 'Heavy silk back-neck designer blouse highlighting a pair of hand-woven peacock threads.'
    },
    {
      id: 4,
      title: 'Rose Gold Sequin Flare',
      category: 'Lehengas',
      image: '/lehenga_rosegold.png',
      description: 'Modern pastel sequin panels styled for evening receptions and sangeet dances.'
    },
    {
      id: 5,
      title: 'Off-Shoulder Ivory Satin Gown',
      category: 'Gowns',
      image: '/gown_aurelia.png',
      description: 'A structural satin corset gown detailed with a subtle Indian zardozi gold lining.'
    },
    {
      id: 6,
      title: 'Delicate Jasmine Vine Sleeves',
      category: 'Maggam Work',
      image: '/blouse_floral_aari.png',
      description: 'Maggam embroidery sleeve borders using gold wire cords and white jasmine beads.'
    },
    {
      id: 7,
      title: 'Deep U-Neck Pearl Dori Back',
      category: 'Blouses',
      image: '/blouse_pearl_back.png',
      description: 'Sophisticated traditional bridal blouse featuring hand-sewn pearl borders.'
    }
  ];

  // Filtering Logic
  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const handleItemClick = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEO 
        title="Haute Couture Portfolio Gallery" 
        description="Browse through Saanjya Fashion's lookbook. Indian bridal lehengas, custom-fitted gowns, aari blouses, and fine hand embroidery works." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/hero_wedding_banner.png" 
            alt="Gallery portfolio background" 
            className="w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-primary" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-bg-ivory pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-semibold mb-3 block">
              Bespoke Lookbook
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Couture Gallery
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              Real Brides • Lookbook Collections • Embroidery Swatches
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-bg-ivory py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            <span className="font-sans text-[10px] tracking-widest text-dark-text/50 uppercase flex items-center gap-1.5 mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Category:
            </span>
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setActiveFilter(opt)}
                className={`px-5 py-2 font-sans text-xs tracking-widest uppercase border transition-all duration-300 cursor-pointer ${
                  activeFilter === opt
                    ? 'bg-primary border-primary text-bg-ivory font-medium'
                    : 'bg-transparent border-secondary/20 text-dark-text hover:border-primary'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Grid list */}
          {filteredItems.length > 0 ? (
            <GalleryGrid 
              items={filteredItems} 
              onItemClick={handleItemClick} 
            />
          ) : (
            <div className="text-center py-20 font-serif text-xl text-primary/60 italic">
              No gallery items found in this section.
            </div>
          )}
        </div>
      </section>

      {/* Lightbox pop up */}
      <ImageLightbox
        isOpen={lightboxOpen}
        items={filteredItems}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}
