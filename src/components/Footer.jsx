import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const InstagramIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-bg-ivory border-t border-secondary/20 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Information */}
        <div className="flex flex-col items-start">
          <Link to="/" className="flex flex-col text-left mb-6 group">
            <span className="font-serif text-2xl md:text-3xl tracking-[0.15em] text-secondary uppercase font-bold">
              SAANJYA
            </span>
            <span className="font-sans text-[8px] md:text-[10px] tracking-[0.4em] text-accent-champagne uppercase font-semibold leading-tight mt-1">
              Designer Boutique & Tailors
            </span>
          </Link>
          <p className="font-sans text-xs text-bg-ivory/70 leading-relaxed mb-6 max-w-sm">
            Crafting luxury bridal lehengas, custom designer gowns, blouses, and intricate hand embroidery since 2012. Translating your bridal dreams into bespoke silhouettes.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 border border-secondary/20 hover:border-secondary hover:bg-white/10 text-secondary transition-all rounded-full flex items-center justify-center" title="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 border border-secondary/20 hover:border-secondary hover:bg-white/10 text-secondary transition-all rounded-full flex items-center justify-center" title="Facebook">
              <FacebookIcon />
            </a>
          </div>
        </div>


        {/* Quick Navigation Links */}
        <div>
          <h4 className="font-serif text-lg text-secondary font-medium tracking-wide mb-6">
            Explore Collections
          </h4>
          <ul className="space-y-3 font-sans text-xs tracking-wider uppercase">
            <li>
              <Link to="/lehengas" className="text-bg-ivory/70 hover:text-secondary transition-colors">
                Bridal Lehengas
              </Link>
            </li>
            <li>
              <Link to="/gowns" className="text-bg-ivory/70 hover:text-secondary transition-colors">
                Wedding Gowns
              </Link>
            </li>
            <li>
              <Link to="/blouses" className="text-bg-ivory/70 hover:text-secondary transition-colors">
                Bridal Blouses
              </Link>
            </li>
            <li>
              <Link to="/maggam-work" className="text-bg-ivory/70 hover:text-secondary transition-colors">
                Maggam Embroidery
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="text-bg-ivory/70 hover:text-secondary transition-colors">
                Couture Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 text-xs font-sans text-bg-ivory/70">
          <h4 className="font-serif text-lg text-secondary font-medium tracking-wide mb-6">
            Bespoke Studio
          </h4>
          <div className="flex items-start gap-3">
            <MapPin className="w-4.5 h-4.5 text-secondary shrink-0" />
            <span>
              123 Couture Enclave, Road No. 4,<br />
              Banjara Hills, Hyderabad,<br />
              Telangana - 500034
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4.5 h-4.5 text-secondary" />
            <a href="tel:+919876543210" className="hover:text-secondary transition-colors">
              +91 98765 43210
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4.5 h-4.5 text-secondary" />
            <a href="mailto:info@saanjyafashion.com" className="hover:text-secondary transition-colors">
              info@saanjyafashion.com
            </a>
          </div>
        </div>

        {/* Store Hours & News */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg text-secondary font-medium tracking-wide mb-6">
            Business Hours
          </h4>
          <div className="flex items-start gap-3 text-xs font-sans text-bg-ivory/70">
            <Clock className="w-4.5 h-4.5 text-secondary shrink-0" />
            <div>
              <p className="mb-1 font-semibold text-bg-ivory">Mon - Sat: 10:30 AM - 8:30 PM</p>
              <p className="mb-3">Sunday: By Appointment Only</p>
              <span className="text-[10px] bg-secondary/15 text-secondary border border-secondary/30 py-1 px-2.5 uppercase tracking-widest font-semibold block w-fit">
                Bridal Consultations Recommended
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-secondary/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-sans text-[10px] tracking-widest text-bg-ivory/40 uppercase">
          &copy; {currentYear} Saanjya Fashion. All rights reserved.
        </div>
        <div className="font-sans text-[10px] tracking-widest text-bg-ivory/40 uppercase flex gap-6">
          <a href="#" className="hover:text-secondary">Privacy Policy</a>
          <a href="#" className="hover:text-secondary">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
