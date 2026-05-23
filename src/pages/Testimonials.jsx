import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Play, Calendar, Star, X } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import LuxuryButton from '../components/LuxuryButton';

export default function Testimonials({ onBookClick }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeVideoBride, setActiveVideoBride] = useState(null);

  const testimonials = [
    {
      id: 1,
      name: 'Pranitha Reddy',
      role: 'Saanjya Bride, Dec 2025',
      text: 'Saanjya made my dream bridal lehenga come to life! The maroon velvet fabric was incredibly rich, and the custom maggam work was so detailed that guests kept asking me where I got it. The fit was absolutely flawless on the first try.',
      image: 'https://images.unsplash.com/photo-1597157639073-69284ac0fdef?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      video: true
    },
    {
      id: 2,
      name: 'Divya Rao',
      role: 'Reception Gown Bride, Oct 2025',
      text: 'For my wedding reception, I wanted a gown that felt like contemporary Paris haute couture but with subtle Indian metallic detailing. The designers at Saanjya sketched the Celeste Gown for me, and the custom fitting with built-in corsetry made me feel like royalty.',
      image: 'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      video: true
    },
    {
      id: 3,
      name: 'Anjali Sharma',
      role: 'Sangeet Half-Lehenga, Jan 2026',
      text: 'I ordered three blouses and a custom half-lehenga for my sangeet. The aari work on the blouses was exceptionally clean. The pattern cutting was done so well that I could dance comfortably all night without the shoulders sliding. Highly recommend the boutique!',
      image: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      video: false
    },
    {
      id: 4,
      name: 'Kavitha Naidu',
      role: 'Maggam Blouse Client, Nov 2025',
      text: 'They did an incredible job with the heavy stone work on my bridal blouse. They even adjusted the sleeves to cover a surgical scar of mine seamlessly, designing custom peacock creepers to cover it. The team is so patient and professional.',
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=150&q=80',
      stars: 5,
      video: false
    }
  ];

  const handlePlayVideo = (name) => {
    setActiveVideoBride(name);
    setVideoOpen(true);
  };

  return (
    <>
      <SEO 
        title="Client Reviews & Real Brides Stories" 
        description="Read testimonials from real Saanjya Fashion brides. Verified reviews about our custom bridal lehengas, reception gowns, and tailored blouses." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=1600&q=80" 
            alt="Bride reviews background" 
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
              Saanjya Brides
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Real Bridal Stories
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              100% Five-Star Reviews • Real Fit Feedback • Legacy Memories
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading 
            title="What Our Brides Say" 
            subtitle="Verified Client Letters" 
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <TestimonialCard
                  name={t.name}
                  role={t.role}
                  text={t.text}
                  stars={t.stars}
                  image={t.image}
                  videoPlaceholder={t.video}
                  onPlayClick={() => handlePlayVideo(t.name)}
                />
              </motion.div>
            ))}
          </div>

          {/* Special Video Showcase callout */}
          <div className="bg-primary text-bg-ivory border border-secondary/20 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-semibold mb-3 block">
                Video Lookbook
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-light mb-4">
                Watch the fitting process in action
              </h3>
              <p className="font-sans text-xs md:text-sm text-bg-ivory/70 leading-relaxed mb-6">
                Watch how we drape, pin, and adjust fabric on live models to lock in the absolute dream silhouette before finalizing the heavy hand embroideries.
              </p>
              <LuxuryButton 
                onClick={() => handlePlayVideo('Behind the Scenes Lookbook')} 
                variant="secondary" 
                icon={Play}
              >
                Watch BTS Video
              </LuxuryButton>
            </div>
            <div 
              onClick={() => handlePlayVideo('Behind the Scenes Lookbook')}
              className="relative aspect-video border border-secondary/25 overflow-hidden group cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80" 
                alt="Video thumbnail" 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 text-bg-ivory fill-bg-ivory" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Video Modal Placeholder */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/95 backdrop-blur-md"
          >
            {/* Backdrop click */}
            <div className="absolute inset-0" onClick={() => setVideoOpen(false)} />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-bg-ivory border-2 border-secondary/30 w-full max-w-2xl overflow-hidden relative shadow-2xl z-10 p-6 text-center"
            >
              <button 
                onClick={() => setVideoOpen(false)} 
                className="absolute top-4 right-4 text-primary hover:text-secondary p-1 z-20 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <h4 className="font-serif text-2xl text-primary font-medium mb-4">
                {activeVideoBride}
              </h4>

              {/* Video frame placeholder */}
              <div className="aspect-video bg-black/90 border border-secondary/20 flex flex-col items-center justify-center text-bg-ivory p-6 relative">
                <Quote className="w-12 h-12 text-secondary/30 mb-4" />
                <p className="font-serif italic text-sm md:text-base text-bg-ivory/80 max-w-md mb-2">
                  "The fit, the draping, the gold work... everything was perfect."
                </p>
                <span className="font-sans text-[10px] tracking-widest text-secondary uppercase font-semibold">
                  Saanjya Bridal Couture Video Loop
                </span>
                
                {/* Visual simulator for a playing video */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 text-[10px] text-bg-ivory/60 font-sans">
                  <span>0:00 / 1:30</span>
                  <div className="flex-grow h-1 bg-white/20 relative rounded-full">
                    <div className="absolute left-0 top-0 bottom-0 w-1/4 bg-secondary rounded-full" />
                  </div>
                  <span>1080p HD</span>
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <LuxuryButton onClick={() => setVideoOpen(false)} variant="outline" className="w-36">
                  Close Player
                </LuxuryButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
