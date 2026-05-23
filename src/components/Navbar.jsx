import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onBookClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when changing route
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Bridal Lehengas', path: '/lehengas' },
    { name: 'Wedding Gowns', path: '/gowns' },
    { name: 'Bridal Blouses', path: '/blouses' },
    { name: 'Maggam Work', path: '/maggam-work' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const isLightNavbar = isScrolled || mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'glass-nav py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo Brand area */}
          <Link to="/" className="flex flex-col text-left group">
            <span className={`font-serif text-xl md:text-2xl tracking-[0.15em] uppercase font-bold group-hover:text-secondary transition-colors duration-300 ${
              isLightNavbar ? 'text-primary' : 'text-bg-ivory'
            }`}>
              SAANJYA
            </span>
            <span className="font-sans text-[7.5px] md:text-[9px] tracking-[0.35em] text-secondary uppercase font-semibold leading-tight mt-0.5">
              Fashion & Couture
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-sans text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 relative py-1 ${
                    isActive 
                      ? (isLightNavbar ? 'text-primary font-semibold' : 'text-secondary font-semibold') 
                      : (isLightNavbar ? 'text-dark-text/70 hover:text-primary' : 'text-bg-ivory/80 hover:text-secondary')
                  }`}
                >
                  {link.name}
                  {/* Subtle hover underline */}
                  <span className={`absolute bottom-0 left-0 h-[1.5px] bg-secondary transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 hover:w-full'
                  }`} />
                </Link>
              );
            })}
          </nav>

          {/* Appointment CTA */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={onBookClick}
              className={`border px-5 py-2.5 font-sans text-[10px] tracking-[0.2em] uppercase font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                isLightNavbar 
                  ? 'border-primary text-primary hover:bg-primary hover:text-bg-ivory' 
                  : 'border-secondary text-secondary hover:bg-secondary hover:text-primary'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Appointment
            </button>
          </div>

          {/* Mobile menu controls */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={onBookClick}
              className={`p-1 transition-colors duration-300 ${
                isLightNavbar ? 'text-primary hover:text-secondary' : 'text-bg-ivory hover:text-secondary'
              }`}
              title="Book Appointment"
            >
              <Calendar className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1 transition-colors duration-300 ${
                isLightNavbar ? 'text-primary hover:text-secondary' : 'text-bg-ivory hover:text-secondary'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-bg-ivory pt-24 px-6 flex flex-col justify-between pb-10 overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`font-serif text-2xl tracking-wide font-light border-b border-secondary/10 pb-2 ${
                      isActive ? 'text-primary font-medium' : 'text-dark-text/70'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col gap-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full bg-primary text-bg-ivory py-4 text-center font-sans text-xs tracking-widest uppercase font-semibold border border-primary hover:border-secondary transition-all"
              >
                Book Appointment
              </button>

              <div className="text-center font-sans text-[10px] tracking-widest text-dark-text/50 uppercase">
                Bridal Couture • Tailoring • Maggam
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
