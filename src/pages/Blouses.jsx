import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, SlidersHorizontal, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import LuxuryButton from '../components/LuxuryButton';
import ImageLightbox from '../components/ImageLightbox';

export default function Blouses({ onBookClick }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filterOptions = ['All', 'Maggam Work', 'Aari Work', 'Stone Work', 'Designer Patterns', 'Back Neck Collections'];

  const blouseDesigns = [
    {
      id: 1,
      title: 'Peacock Motif Maggam Blouse',
      category: 'Maggam Work',
      image: '/blouse_peacock.png',
      description: 'Intricate gold-embellished peacock embroidery on deep red velvet base with heavy sleeve paneling.',
      heightClass: 'aspect-[3/4]'
    },
    {
      id: 2,
      title: 'Floral Lattice Aari Sleeve',
      category: 'Aari Work',
      image: '/blouse_floral_aari.png',
      description: 'Fine silk thread work with delicate jasmine vine lattice pattern along the elbow-length sleeves.',
      heightClass: 'aspect-square'
    },
    {
      id: 3,
      title: 'Kundan & Zarkan Stone Blouse',
      category: 'Stone Work',
      image: '/blouse_kundan.png',
      description: 'Heavily encrusted white zarkan and colored Kundan stones along the sweetheart collar neckline.',
      heightClass: 'aspect-[4/5]'
    },
    {
      id: 4,
      title: 'Asymmetrical Sheer Panel Blouse',
      category: 'Designer Patterns',
      image: '/blouse_sheer.png',
      description: 'Contemporary sheer net panel layout with delicate sequin spray, ideal for wedding receptions.',
      heightClass: 'aspect-[3/4]'
    },
    {
      id: 5,
      title: 'Royal U-Cut Pearl Back Neck',
      category: 'Back Neck Collections',
      image: '/blouse_pearl_back.png',
      description: 'Plunging deep U-cut back bordered with hand-sewn real pearls and gold dori accents.',
      heightClass: 'aspect-[4/5]'
    },
    {
      id: 6,
      title: 'Brocade Bordered Elbow Sleeve',
      category: 'Traditional',
      image: '/blouse_brocade.png',
      description: 'Classic silk brocade border sleeves, detailed with micro zardozi hand embroidery.',
      heightClass: 'aspect-square'
    }
  ];

  // Filtering Logic
  const filteredBlouses = activeFilter === 'All'
    ? blouseDesigns
    : blouseDesigns.filter(item => item.category === activeFilter);

  const handleItemClick = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEO 
        title="Custom Designer Bridal Blouses Hyderabad" 
        description="Browse Saanjya Fashion's bridal blouses. Custom maggam work, fine aari work, kundan stone work, and premium back-neck layouts." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/hero_wedding_banner.png" 
            alt="Designer blouses background" 
            className="w-full h-full object-cover object-center opacity-25"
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
              Bespoke Embroidery
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Designer Bridal Blouses
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              Maggam Work • Kundan Accents • Exquisite Back Necks
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blouses catalog section */}
      <section className="bg-bg-ivory py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section description */}
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="font-sans text-sm text-dark-text/70 leading-relaxed">
              A bridal blouse is the crown jewel of the traditional saree. At Saanjya, we translate individual neck layouts, sleeve borders, and key embroidery details into structured masterpieces with perfect armhole curves and non-slip shoulders.
            </p>
          </div>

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

          {/* Pinterest Masonry Grid */}
          {filteredBlouses.length > 0 ? (
            <div className="masonry-grid-pinterest">
              {filteredBlouses.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(idx)}
                  className="masonry-item-pinterest group relative cursor-pointer overflow-hidden border border-secondary/15 bg-white mb-6"
                >
                  {/* Image with dynamic aspect ratios for Pinterest feel */}
                  <div className={`w-full overflow-hidden ${item.heightClass} bg-bg-ivory`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Caption */}
                  <div className="p-5 border-t border-secondary/10 text-center">
                    <span className="font-sans text-[9px] tracking-widest uppercase text-secondary font-bold block mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg text-primary font-medium">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-dark-text/60 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Elegant hover frame */}
                  <div className="absolute inset-4 border border-secondary/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 font-serif text-xl text-primary/60 italic">
              No matching blouse designs found.
            </div>
          )}
        </div>
      </section>

      {/* Tailoring & Shoulder Fit Promise */}
      <section className="bg-primary text-bg-ivory py-20 px-4 md:px-8 border-t border-secondary/20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-semibold mb-3 block">
              The Perfect Fit Guarantee
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light mb-6">
              Engineering the Perfect Blouse
            </h3>
            <p className="font-sans text-sm text-bg-ivory/80 leading-relaxed mb-6">
              Heavy embroideries can make blouse fabrics sag or pull. At Saanjya, we integrate structural canvas lining, custom cups, armhole spacing formulas, and non-slip shoulder loops to guarantee comfort.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span className="font-sans text-xs md:text-sm text-bg-ivory/70"><strong>No-Slip shoulder padding</strong> keeps deep necklines secure.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span className="font-sans text-xs md:text-sm text-bg-ivory/70"><strong>Custom cup sizing</strong> ensures perfect contour layout.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span className="font-sans text-xs md:text-sm text-bg-ivory/70"><strong>Armhole canvas linings</strong> prevent fabric chafing.</span>
              </div>
            </div>
          </div>
          <div className="aspect-[4/3] border border-secondary/15 overflow-hidden">
            <img 
              src="/artisan_embroidery.png" 
              alt="Blouse back detailing" 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Lightbox for Blouses */}
      <ImageLightbox
        isOpen={lightboxOpen}
        items={filteredBlouses}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}
