import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Star, Heart, CheckCircle2, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import LuxuryButton from '../components/LuxuryButton';
import SectionHeading from '../components/SectionHeading';
import AnimatedCounter from '../components/AnimatedCounter';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';

export default function Home({ onBookClick }) {
  const categories = [
    {
      title: 'Bridal Lehengas',
      description: 'Opulent royal maroons and golds handcrafted with zardozi, hand embroidery, and premium silks designed for the modern royal bride.',
      image: '/bridal_lehenga.png',
      link: '/lehengas',
      badge: 'Couture'
    },
    {
      title: 'Wedding Gowns',
      description: 'Elegant contemporary bridal silhouettes featuring intricate lace, hand-sewn pearls, and dramatic trains customized to perfection.',
      image: '/wedding_gown.png',
      link: '/gowns',
      badge: 'Bespoke'
    },
    {
      title: 'Bridal Blouses',
      description: 'Exquisite tailored necklines featuring custom details, stone motifs, heavy aari craft, and personalized pattern back-necks.',
      image: '/kundan_blouse.png',
      link: '/blouses',
      badge: 'Maggam Art'
    },
    {
      title: 'Maggam Work',
      description: 'Timeless traditional embroidery using golden threads, beads, and silk threads. Every piece is handcrafted by master artisans.',
      image: '/artisan_embroidery.png',
      link: '/maggam-work',
      badge: 'Masterclass'
    }
  ];

  const galleryPreview = [
    {
      image: '/bridal_lehenga.png',
      title: 'The Crimson Majesty Lehenga',
      category: 'Bridal Lehengas'
    },
    {
      image: '/wedding_gown.png',
      title: 'Ivory Lace Royal Gown',
      category: 'Wedding Gowns'
    },
    {
      image: '/kundan_blouse.png',
      title: 'Fine Silk Gold Border Aari Blouse',
      category: 'Bridal Blouses'
    }
  ];

  return (
    <>
      <SEO 
        title="Bespoke Indian Bridal Couture & Tailors" 
        description="Discover Saanjya Fashion. Custom bridal lehengas, royal wedding gowns, maggam embroidery, and premium boutique tailoring in Hyderabad." 
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
        {/* Dynamic Zoom Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero_wedding_banner.png" 
            alt="Royal Bride Banner" 
            className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[zoom-out_20s_infinite_ease-out]"
          />
          {/* Elegant vignette and gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center text-bg-ivory pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center"
          >
            <span className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-secondary font-bold mb-4">
              Bespoke Designer Boutique & Tailoring
            </span>
            
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-wide leading-[1.1] mb-6">
              Crafting Dreams Into <br className="hidden md:inline" />
              <span className="italic font-normal text-secondary">Bridal Elegance</span>
            </h1>
            
            <p className="font-sans text-sm md:text-lg font-light tracking-wider text-bg-ivory/80 max-w-xl mx-auto mb-10 leading-relaxed">
              Custom bridal couture designed with passion, precision, and timeless heritage embroidery. Perfect fittings, exclusive craftsmanship.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <LuxuryButton onClick={onBookClick} variant="secondary" icon={Calendar}>
                Book Consultation
              </LuxuryButton>
              <Link to="/lehengas">
                <LuxuryButton variant="goldOutline">
                  Explore Couture
                </LuxuryButton>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce pointer-events-none">
          <span className="text-[10px] tracking-[0.3em] text-accent-champagne/60 uppercase">Scroll to Discover</span>
        </div>
      </section>

      {/* Brand Statistics Counters */}
      <section className="bg-bg-ivory py-12 border-b border-secondary/15">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          <AnimatedCounter value={1200} suffix="+" label="Happy Brides" />
          <AnimatedCounter value={2500} suffix="+" label="Custom Designs" />
          <AnimatedCounter value={12} suffix="+" label="Years Experience" />
          <AnimatedCounter value={100} suffix="%" label="Perfect Fit Promise" />
        </div>
      </section>

      {/* Featured Service Categories */}
      <section className="bg-bg-ivory/60 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Our Bespoke Offerings" 
            subtitle="Couture & Tailoring Services" 
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, idx) => (
              <ServiceCard
                key={idx}
                title={cat.title}
                description={cat.description}
                image={cat.image}
                link={cat.link}
                badge={cat.badge}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / Editorial section */}
      <section className="bg-primary text-bg-ivory py-24 px-4 md:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Visual Collage */}
          <div className="relative aspect-[4/5] overflow-hidden border border-secondary/25">
            <img 
              src="/artisan_embroidery.png" 
              alt="Artisan embroidering" 
              className="w-full h-full object-cover object-center"
            />
            {/* Elegant overlay frame */}
            <div className="absolute inset-6 border border-secondary/20 pointer-events-none" />
          </div>

          {/* Right Narrative */}
          <div className="flex flex-col items-start">
            <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-bold mb-4">
              Our Craftsmanship Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-bg-ivory leading-tight mb-8">
              Bespoke Silhouettes Crafted By Master Hands
            </h2>
            <p className="font-sans text-sm md:text-base text-bg-ivory/70 leading-relaxed mb-6">
              At Saanjya Fashion, tailoring is not just an assembly of fabric; it is an intimate art form. Every bridal lehenga, every intricate Maggam embroidery design, and every custom-fitted gown is shaped over hours of precision cutting, custom designing, and master weaving.
            </p>
            <p className="font-sans text-sm md:text-base text-bg-ivory/70 leading-relaxed mb-10">
              We employ traditional artisans who have preserved handwork skills for generations. When you wear Saanjya, you wear a legacy of Indian textile heritage combined with contemporary design aesthetics.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mb-10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-sans text-xs tracking-wider uppercase font-semibold text-bg-ivory/90">Personal Designer Consultation</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-sans text-xs tracking-wider uppercase font-semibold text-bg-ivory/90">Premium Fabrics Only</span>
              </div>
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-sans text-xs tracking-wider uppercase font-semibold text-bg-ivory/90">Custom Fitting Guarantee</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-secondary shrink-0" />
                <span className="font-sans text-xs tracking-wider uppercase font-semibold text-bg-ivory/90">Award-winning Artisans</span>
              </div>
            </div>

            <Link to="/about">
              <LuxuryButton variant="goldOutline" icon={ArrowRight}>
                Our Journey
              </LuxuryButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Luxury Gallery Preview Grid */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
            <SectionHeading 
              title="The Lookbook Preview" 
              subtitle="Curated Editorial Designs" 
              align="left"
              className="mb-0!"
            />
            <Link 
              to="/gallery" 
              className="mt-4 md:mt-0 font-sans text-xs tracking-widest uppercase text-primary hover:text-secondary font-bold flex items-center gap-2 border-b border-primary/20 pb-1"
            >
              View Full Gallery
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {galleryPreview.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="group border border-secondary/15 overflow-hidden flex flex-col h-full bg-white relative"
              >
                <div className="aspect-[3/4] overflow-hidden bg-bg-ivory">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 text-center bg-bg-ivory/30 border-t border-secondary/10">
                  <span className="text-[9px] tracking-[0.2em] font-sans text-secondary uppercase font-bold block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg text-primary font-medium">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Testimonial Banner */}
      <section className="bg-bg-ivory/40 py-20 px-4 md:px-8 border-t border-secondary/10">
        <div className="max-w-5xl mx-auto text-center">
          <span className="font-sans text-xs tracking-[0.25em] text-secondary uppercase font-bold mb-3 block">
            Client Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-light mb-12">
            Voices of Saanjya Brides
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <TestimonialCard 
              name="Pranitha Reddy"
              role="Saanjya Bride, Dec 2025"
              text="Saanjya made my dream bridal lehenga come to life! The maroon velvet fabric was incredibly rich, and the custom maggam work was so detailed that guests kept asking me where I got it. The fit was absolutely flawless on the first try."
              stars={5}
              image="/hero_wedding_banner.png"
            />
          </div>

          <div className="mt-8">
            <Link to="/testimonials" className="font-sans text-xs tracking-widest uppercase font-bold text-primary hover:text-secondary border-b border-primary/20 pb-1">
              Read All Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Elegant Appointment CTA Block */}
      <section className="bg-primary text-bg-ivory py-20 px-4 md:px-8 border-t border-secondary/25 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          {/* Subtle design pattern background overlay */}
          <div className="w-full h-full bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-secondary font-bold mb-4">
            Exclusive Bridal Experience
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light mb-6 text-bg-ivory leading-tight">
            Ready to Begin Designing Your Dream Gown?
          </h2>
          <p className="font-sans text-sm md:text-base text-bg-ivory/70 max-w-xl mb-10 leading-relaxed">
            Reserve a personal session with our senior designer. Together, we will sketch, swatch, and fit your custom wedding couture.
          </p>
          <LuxuryButton onClick={onBookClick} variant="secondary" icon={Calendar}>
            Book Design Session
          </LuxuryButton>
        </div>
      </section>
    </>
  );
}
