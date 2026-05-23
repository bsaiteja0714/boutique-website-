import { motion } from 'framer-motion';
import { Calendar, Heart, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import LuxuryButton from '../components/LuxuryButton';

export default function About({ onBookClick }) {
  const timelineEvents = [
    {
      year: '2012',
      title: 'The Founding',
      description: 'Saanjya Fashion was founded in Hyderabad with a single boutique sewing room, focusing on traditional sarees and bespoke blouses.'
    },
    {
      year: '2015',
      title: 'Maggam Masterclass',
      description: 'We gathered a team of ten expert traditional embroiderers and set up our dedicated hand-maggam workshop.'
    },
    {
      year: '2018',
      title: 'Bridal Expansion',
      description: 'Launched our signature Royal Bridal Lehenga line, combining heavyweight silks with pure gold-thread zardozi.'
    },
    {
      year: '2021',
      title: 'Contemporary Gowns',
      description: 'Introduced customized Western wedding gowns and reception gowns, featuring premium imported laces and tulle.'
    },
    {
      year: '2026',
      title: 'Legacy Couture Studio',
      description: 'Now recognized as Hyderabad’s luxury choice, having styled over 1,200 brides with custom-tailored silhouettes.'
    }
  ];

  return (
    <>
      <SEO 
        title="Our Story & Bespoke Craftsmanship" 
        description="Learn about Saanjya Fashion. Read our design journey, custom tailoring expertise, and designer philosophy that makes us Hyderabad’s luxury bridal boutique." 
      />

      {/* Hero Banner Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/boutique_about_bg.png" 
            alt="Designer boutique background" 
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
              The Heritage of Saanjya
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Our Journey of Bridal Couture
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              Bespoke Tailoring • Timeless Embroidery • Perfect Fit
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Story & Visual Narrative */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Brand Story */}
          <div className="flex flex-col items-start">
            <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-bold mb-3">
              Established 2012
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-light mb-8">
              Bespoke Silhouettes Crafted for a Lifetime
            </h2>
            <p className="font-sans text-sm md:text-base text-dark-text/80 leading-relaxed mb-6">
              Saanjya Fashion was built on a simple vision: to give every bride the absolute royal treatment on her wedding day. What started as a small, specialized tailoring shop has transformed into a high-end designer bridal boutique, specializing in both traditional Indian bridal wear and contemporary Western gowns.
            </p>
            <p className="font-sans text-sm md:text-base text-dark-text/80 leading-relaxed mb-6">
              We understand that a wedding gown or lehenga is not just clothing; it is a memory, a family heirloom, and a work of art. This is why we refuse to mass-produce. Every design starts from a custom sketch and is crafted around the exact measurements of the bride.
            </p>
            <p className="font-sans text-sm md:text-base text-dark-text/80 leading-relaxed mb-10">
              Our tailoring team comprises master pattern cutters and detail-oriented seamstresses who ensure the drape, weight, and fit of each outfit feel like a second skin.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full pt-4 border-t border-secondary/15">
              <div className="flex flex-col">
                <Heart className="w-6 h-6 text-secondary mb-2" />
                <h4 className="font-serif text-base text-primary font-semibold mb-1">Tailored for You</h4>
                <p className="font-sans text-[11px] text-dark-text/60">Every stitch matches your unique measurements.</p>
              </div>
              <div className="flex flex-col">
                <Award className="w-6 h-6 text-secondary mb-2" />
                <h4 className="font-serif text-base text-primary font-semibold mb-1">Maggam Artistry</h4>
                <p className="font-sans text-[11px] text-dark-text/60">Intricate zari, stones, and beads hand-sewn.</p>
              </div>
              <div className="flex flex-col">
                <Sparkles className="w-6 h-6 text-secondary mb-2" />
                <h4 className="font-serif text-base text-primary font-semibold mb-1">Couture Fabrics</h4>
                <p className="font-sans text-[11px] text-dark-text/60">Silks, velvets, and laces curated globally.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Image Collage */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="border border-secondary/15 overflow-hidden aspect-[3/4]">
                <img 
                  src="/wedding_gown.png" 
                  alt="Bride details" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="border border-secondary/15 overflow-hidden aspect-square">
                <img 
                  src="/kundan_blouse.png" 
                  alt="Pattern designing" 
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="border border-secondary/15 overflow-hidden aspect-square">
                <img 
                  src="/artisan_embroidery.png" 
                  alt="Zardozi work" 
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="border border-secondary/15 overflow-hidden aspect-[3/4]">
                <img 
                  src="/bridal_lehenga.png" 
                  alt="Bespoke studio fitting" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Timeline */}
      <section className="bg-bg-ivory/50 py-20 px-4 md:px-8 border-t border-b border-secondary/10">
        <div className="max-w-5xl mx-auto">
          <SectionHeading 
            title="Milestones of Our Legacy" 
            subtitle="The Journey Timeline" 
            align="center"
          />

          <div className="relative border-l border-secondary/20 ml-4 md:ml-32 pl-8 md:pl-16 space-y-12 py-4">
            {timelineEvents.map((evt, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Year Marker */}
                <div className="absolute -left-[53px] md:-left-[121px] top-0 flex items-center justify-end w-10 md:w-24">
                  <span className="font-serif text-lg md:text-xl font-bold text-primary bg-bg-ivory px-2">
                    {evt.year}
                  </span>
                </div>
                
                {/* Visual Dot on Line */}
                <div className="absolute -left-[37px] md:-left-[69px] top-1.5 w-3 h-3 bg-secondary rounded-full border-2 border-bg-ivory" />

                <div className="bg-white border border-secondary/10 p-5 md:p-6 shadow-sm max-w-2xl">
                  <h4 className="font-serif text-lg text-primary font-semibold mb-2">
                    {evt.title}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-dark-text/70 leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Designer Philosophy */}
      <section className="bg-primary text-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-bold mb-4">
            Our Promise
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-bg-ivory mb-6">
            "We do not create clothing. We weave the visual soundtrack of your special day."
          </h2>
          <div className="w-16 h-[1.5px] bg-secondary mb-8" />
          <p className="font-sans text-sm md:text-base text-bg-ivory/80 leading-relaxed max-w-2xl mb-10">
            Every bride deserves a stress-free fitting process. Our signature booking allows multi-stage trials, sample embroidery approvals, and direct access to your head pattern maker throughout the customization cycle.
          </p>
          <LuxuryButton onClick={onBookClick} variant="secondary" icon={Calendar}>
            Schedule a Consultation
          </LuxuryButton>
        </div>
      </section>
    </>
  );
}
