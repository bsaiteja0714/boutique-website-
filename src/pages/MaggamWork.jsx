import { motion } from 'framer-motion';
import { Calendar, PenTool, Sparkles, Hammer, ShieldCheck, Gift } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import LuxuryButton from '../components/LuxuryButton';

export default function MaggamWork({ onBookClick }) {
  const steps = [
    {
      icon: PenTool,
      title: 'Concept & Sketching',
      description: 'Collaborate with designers to select motifs (floral, peacocks, geometric) and map the embroidery layout to your body measurements.'
    },
    {
      icon: Sparkles,
      title: 'Tracing & Drafting',
      description: 'The sketch is drafted onto fine tracing paper. Pinpricks are made along the lines, and the pattern is transferred using chalk powders onto raw silk or velvet.'
    },
    {
      icon: Hammer,
      title: 'Embroidery on Frame (Adda)',
      description: 'The fabric is stretched tightly across a large wooden frame (adda). Master karigars use needle-hooks (maggam needles) to stitch gold cords, beads, and gems.'
    },
    {
      icon: ShieldCheck,
      title: 'Finishing & Trimming',
      description: 'Loose threads are trimmed, backing fabric is stabilized, beads are reinforced, and the panel is carefully steam-ironed from the reverse side.'
    },
    {
      icon: Gift,
      title: 'Delivery & Inspection',
      description: 'A dedicated design coordinator performs a final quality audit against the pattern sketch before it is wrapped in luxury bridal boxes.'
    }
  ];

  const embroideryStyles = [
    {
      title: 'Zardozi Thread Work',
      description: 'Historically favored by royalty, zardozi utilizes coiled gold and silver wire (kalabattu) to create dense, 3D textured reliefs.',
      image: '/maggam_zardozi_working.png'
    },
    {
      title: 'Aari Chain Stitching',
      description: 'Highly detailed thread layouts using specialized chain-stitch hooks, rendering intricate floral patterns and micro-shading.',
      image: '/maggam_aari_working.png'
    },
    {
      title: 'Kundan & Bead Appliqué',
      description: 'Flat, foil-backed glass stones (Kundan) and micro beads are hand-sewn with silk threads to form brilliant jeweled segments.',
      image: '/blouse_kundan.png'
    }
  ];

  return (
    <>
      <SEO 
        title="Royal Hand Maggam Embroidery Hyderabad" 
        description="Experience the fine art of hand maggam embroidery. Custom zardozi work, aari chain stitches, and kundan stone layouts handcrafted by master artisans." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="/hero_wedding_banner.png" 
            alt="Maggam embroidery closeup" 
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
              Heritage Embroidery Art
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Maggam & Zardozi Craft
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              100% Hand-Stitched • Heirloom Quality • Legacy Artistry
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Embroidery Showcases */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Signature Embroidery Styles" 
            subtitle="Artisan Crafts" 
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {embroideryStyles.map((style, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="bg-white border border-secondary/15 overflow-hidden flex flex-col group h-full shadow-sm"
              >
                <div className="aspect-[4/3] overflow-hidden bg-bg-ivory">
                  <img 
                    src={style.image} 
                    alt={style.title} 
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h4 className="font-serif text-xl text-primary font-medium mb-3">
                    {style.title}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-dark-text/75 leading-relaxed">
                    {style.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Process Timeline Section */}
          <SectionHeading 
            title="Crafting Step-by-Step" 
            subtitle="The Creation Timeline" 
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {steps.map((st, idx) => {
              const Icon = st.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white border border-secondary/10 p-5 rounded-sm flex flex-col items-center text-center relative group"
                >
                  {/* Step number badge */}
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-primary font-serif font-bold text-xs py-1 px-3 border border-bg-ivory rounded-full shadow-md">
                    0{idx + 1}
                  </span>
                  
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-secondary mb-4 mt-2 group-hover:bg-primary group-hover:text-bg-ivory transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <h4 className="font-serif text-base text-primary font-semibold mb-2">
                    {st.title}
                  </h4>
                  <p className="font-sans text-[11px] text-dark-text/70 leading-relaxed">
                    {st.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Embedded Video Showcase / Banner Callout */}
      <section className="bg-primary text-bg-ivory py-24 px-4 md:px-8 relative overflow-hidden border-t border-secondary/20">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-bold mb-4">
            Traditional Hand Loom Preservation
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light mb-6">
            Preserving a Century of Loom Art
          </h2>
          <p className="font-sans text-sm md:text-base text-bg-ivory/80 leading-relaxed max-w-xl mb-10">
            Saanjya works with native weavers and craftsmen in Telangana and Andhra Pradesh, guaranteeing fair pay while providing you with unmatched gold cordings and custom patterns.
          </p>
          <LuxuryButton onClick={onBookClick} variant="secondary" icon={Calendar}>
            Request Custom Swatch
          </LuxuryButton>
        </div>
      </section>
    </>
  );
}
