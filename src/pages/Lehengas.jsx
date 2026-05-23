import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, SlidersHorizontal } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import LuxuryButton from '../components/LuxuryButton';
import GalleryGrid from '../components/GalleryGrid';
import ImageLightbox from '../components/ImageLightbox';

export default function Lehengas({ onBookClick }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filterOptions = ['All', 'Bridal', 'Engagement', 'Reception', 'Traditional', 'Contemporary'];

  const lehengaDesigns = [
    {
      id: 1,
      title: 'The Crimson Empress Lehenga',
      category: 'Bridal',
      image: '/bridal_lehenga.png',
      description: 'Stunning crimson raw silk lehenga showcasing pure gold thread zardozi, hand-stitched ruby red beads, and standard double-dupatta styling.',
      price: 'Bespoke Quote'
    },
    {
      id: 2,
      title: 'Rose-Gold Pastel Lehenga',
      category: 'Engagement',
      image: '/lehenga_rosegold.png',
      description: 'Modern blush pink net lehenga adorned with champagne gold sequins, glass beads, and a contemporary sheer panel blouse.',
      price: 'Bespoke Quote'
    },
    {
      id: 3,
      title: 'Emerald Palace Lehenga',
      category: 'Reception',
      image: '/lehenga_emerald.png',
      description: 'Royal emerald green velvet lehenga styled with hand-woven silk brocade borders and heavy stone-embellished geometric motifs.',
      price: 'Bespoke Quote'
    },
    {
      id: 4,
      title: 'Kanchipuram Silk Half-Lehenga',
      category: 'Traditional',
      image: '/lehenga_kanchipuram.png',
      description: 'Classic South Indian traditional half lehenga using authentic mustard yellow and red temple borders with custom gold zari thread work.',
      price: 'Bespoke Quote'
    },
    {
      id: 5,
      title: 'Champagne Shimmer Lehenga',
      category: 'Contemporary',
      image: '/lehenga_champagne.png',
      description: 'Abstract metallic sequin work over net, featuring a luxury structured corset bodice and dramatic modern flares.',
      price: 'Bespoke Quote'
    },
    {
      id: 6,
      title: 'The Royal Velvet Maroon',
      category: 'Bridal',
      image: '/lehenga_royalmaroon.png',
      description: 'Deep royal maroon heavy velvet lehenga detailing mughal gate motifs, pure gold thread embroideries, and custom pearl borders.',
      price: 'Bespoke Quote'
    }
  ];

  // Filtering Logic
  const filteredLehengas = activeFilter === 'All' 
    ? lehengaDesigns 
    : lehengaDesigns.filter(item => item.category === activeFilter);

  const handleItemClick = (index) => {
    // Find absolute index of the filtered item in the filtered list
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEO 
        title="Royal Bridal Lehengas Collection" 
        description="Explore Saanjya Fashion's royal bridal lehengas. Traditional crimson zardozi, modern engagement pastels, and reception silhouettes custom-fitted." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/hero_wedding_banner.png" 
            alt="Bridal lehengas backdrop" 
            className="w-full h-full object-cover object-top opacity-20"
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
              Bespoke Bridal Wear
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Royal Bridal Lehengas
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              Handcrafted Royalty • Customized Silhouettes • Perfect Draping
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Catalog Showcase */}
      <section className="bg-bg-ivory py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Description */}
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="font-sans text-sm text-dark-text/70 leading-relaxed">
              Every Saanjya lehenga is custom designed to accentuate your beauty. From pure Kanchipuram silks to fine French tulles and velvets, we curate raw fabrics and weave magic through custom hand embroideries.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            <span className="font-sans text-[10px] tracking-widest text-dark-text/50 uppercase flex items-center gap-1.5 mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter By:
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

          {/* Grid View */}
          {filteredLehengas.length > 0 ? (
            <GalleryGrid 
              items={filteredLehengas} 
              onItemClick={handleItemClick} 
            />
          ) : (
            <div className="text-center py-20 font-serif text-xl text-primary/60 italic">
              No matching designs found.
            </div>
          )}
        </div>
      </section>

      {/* Embroidery/Design Detail Highlight */}
      <section className="bg-primary text-bg-ivory py-20 px-4 md:px-8 border-t border-secondary/20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] border border-secondary/15 overflow-hidden">
            <img 
              src="/artisan_embroidery.png" 
              alt="Hand detailing embroidery closeup" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-semibold mb-3 block">
              Bespoke Design Cycle
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light mb-6">
              The 3-Trial Custom Process
            </h3>
            <ul className="space-y-4 font-sans text-xs md:text-sm text-bg-ivory/80">
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">01.</span>
                <span><strong>Design Sketching & Swatching:</strong> We sit with you to select your base fabrics, embroidery threads, and draw out a unique custom layout.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">02.</span>
                <span><strong>Toile/Canvas Fitting:</strong> A plain fabric mockup of the lehenga is stitched to lock in the draping waist, flare, and blouse outline.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">03.</span>
                <span><strong>Embroidery & Final Fitting:</strong> Once elements are embroidered, the pieces are sewn together. The final trials adjust micro-details before delivery.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Booking Prompt */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8 text-center border-t border-secondary/10">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <span className="font-sans text-xs tracking-[0.2em] text-secondary uppercase font-bold mb-3">
            Exclusively Yours
          </span>
          <h2 className="font-serif text-3xl text-primary font-light mb-6">
            Consult a Designer to Plan Your Lehenga
          </h2>
          <p className="font-sans text-sm text-dark-text/70 mb-10 max-w-md leading-relaxed">
            Reserve a complimentary 45-minute studio design session to review catalog fabric swatches and sketch layouts.
          </p>
          <LuxuryButton onClick={onBookClick} variant="primary" icon={Calendar}>
            Schedule Fitting
          </LuxuryButton>
        </div>
      </section>

      {/* Lightbox popup */}
      <ImageLightbox
        isOpen={lightboxOpen}
        items={filteredLehengas}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}
