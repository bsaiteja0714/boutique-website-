import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, ShieldCheck, Heart } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import LuxuryButton from '../components/LuxuryButton';
import ImageLightbox from '../components/ImageLightbox';

export default function Gowns({ onBookClick }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const gownCollection = [
    {
      id: 1,
      title: 'The Grace Cathedral Gown',
      image: '/gown_grace.png',
      category: 'French Lace & Silk Tulle',
      description: 'Stunning structural corset gown featuring a hand-appliqued French lace bodice, delicate illusion sleeves, and a cascading 3-meter cathedral train.',
      price: 'Bespoke Quote'
    },
    {
      id: 2,
      title: 'Aurelia Gold-Thread Gown',
      image: '/gown_aurelia.png',
      category: 'Bespoke Fusion Gown',
      description: 'A luxurious off-shoulder fusion bridal gown featuring fine ivory satin, structured padding, and delicate Indian hand-embroidered gold creepers along the hemline.',
      price: 'Bespoke Quote'
    },
    {
      id: 3,
      title: 'The Celeste Mermaid Gown',
      image: '/gown_celeste.png',
      category: 'Beaded Crepe',
      description: 'Elegant body-hugging mermaid silhouette in heavy silk crepe, detailed with a low illusion back, hand-embroidered pearls, and crystal embellishments.',
      price: 'Bespoke Quote'
    }
  ];

  const handleOpenLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <SEO 
        title="Bespoke Wedding Gowns Collection" 
        description="Explore Saanjya Fashion's editorial wedding gowns. French lace, custom mermaid silhouettes, and elegant ivory fusion gowns tailored to perfection." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/hero_wedding_banner.png" 
            alt="Wedding gowns backdrop" 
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
              Bespoke Bridal silhouettes
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Bespoke Wedding Gowns
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              French Laces • Illusion Backs • Customized Trains
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gown Showcase Editorial Grid */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="The Bridal Gown Edit" 
            subtitle="Custom Haute Couture" 
            align="center"
          />

          <div className="space-y-24">
            {gownCollection.map((gown, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={gown.id} 
                  className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Visual Gown Frame */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    onClick={() => handleOpenLightbox(index)}
                    className="w-full lg:w-1/2 aspect-[3/4] border border-secondary/15 overflow-hidden group cursor-pointer relative"
                  >
                    <img 
                      src={gown.image} 
                      alt={gown.title} 
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute inset-4 border border-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </motion.div>

                  {/* Content details */}
                  <div className="w-full lg:w-1/2 flex flex-col items-start">
                    <span className="font-sans text-xs tracking-[0.2em] text-secondary uppercase font-semibold mb-3">
                      {gown.category}
                    </span>
                    <h3 className="font-serif text-3xl md:text-4xl text-primary font-light mb-6">
                      {gown.title}
                    </h3>
                    <p className="font-sans text-sm md:text-base text-dark-text/75 leading-relaxed mb-8">
                      {gown.description}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8 pt-6 border-t border-secondary/10">
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-secondary" />
                        <span className="font-sans text-xs text-dark-text/80">Tailored Inner Corset Structure</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-secondary" />
                        <span className="font-sans text-xs text-dark-text/80">Custom Train Length Options</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-secondary" />
                        <span className="font-sans text-xs text-dark-text/80">Premium Imported Lining</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-secondary" />
                        <span className="font-sans text-xs text-dark-text/80">Matching Bridal Veil Included</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <LuxuryButton onClick={onBookClick} variant="primary" icon={Calendar}>
                        Request Customization
                      </LuxuryButton>
                      <span className="font-sans text-xs text-secondary tracking-widest uppercase font-semibold">
                        {gown.price}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Structured Fitting and Quality Details */}
      <section className="bg-primary text-bg-ivory py-24 px-4 md:px-8 border-t border-secondary/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-bold mb-3 block">
              Bespoke Fitting Standards
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-light text-bg-ivory">
              Why Saanjya Gowns Excel
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-secondary/15 p-6 md:p-8 rounded-sm">
              <ShieldCheck className="w-8 h-8 text-secondary mb-4" />
              <h4 className="font-serif text-lg font-medium mb-3">Double Lining Fit</h4>
              <p className="font-sans text-xs md:text-sm text-bg-ivory/70 leading-relaxed">
                All wedding gowns feature a soft satin layer and a heavy silk layer, ensuring full opacity, beautiful structural form, and scratch-free comfort.
              </p>
            </div>
            <div className="bg-white/5 border border-secondary/15 p-6 md:p-8 rounded-sm">
              <Heart className="w-8 h-8 text-secondary mb-4" />
              <h4 className="font-serif text-lg font-medium mb-3">Anatomical Corsetry</h4>
              <p className="font-sans text-xs md:text-sm text-bg-ivory/70 leading-relaxed">
                Our templates incorporate multi-panel soft-boning corsets, offering support, posture alignment, and custom waist adjustments.
              </p>
            </div>
            <div className="bg-white/5 border border-secondary/15 p-6 md:p-8 rounded-sm">
              <Calendar className="w-8 h-8 text-secondary mb-4" />
              <h4 className="font-serif text-lg font-medium mb-3">Multi-Stage Fitting</h4>
              <p className="font-sans text-xs md:text-sm text-bg-ivory/70 leading-relaxed">
                We perform initial layout checks, fabric drapery adjustments, and final hem adjustments, leaving no space for fitting issues on your big day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Prompt */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8 text-center border-t border-secondary/10">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <span className="font-sans text-xs tracking-[0.2em] text-secondary uppercase font-bold mb-3">
            Exclusively Bespoke
          </span>
          <h2 className="font-serif text-3xl text-primary font-light mb-6">
            Design Your Custom Gown With Us
          </h2>
          <p className="font-sans text-sm text-dark-text/70 mb-10 max-w-md leading-relaxed">
            Discuss shapes, necklines, lace configurations, and matching custom veils with our bridal designers.
          </p>
          <LuxuryButton onClick={onBookClick} variant="primary" icon={Calendar}>
            Book Design Consultation
          </LuxuryButton>
        </div>
      </section>

      {/* Lightbox for Gowns */}
      <ImageLightbox
        isOpen={lightboxOpen}
        items={gownCollection}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}
