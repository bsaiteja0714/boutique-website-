import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle, Calendar, User } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import LuxuryButton from '../components/LuxuryButton';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Bridal Lehengas',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'Bridal Lehengas',
      date: '',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <>
      <SEO 
        title="Schedule Your Bridal Fitting & Contact Us" 
        description="Contact Saanjya Fashion boutique in Banjara Hills, Hyderabad. Book a private fitting session, view our business hours, or chat with our designer via WhatsApp." 
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-primary overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=1600&q=80" 
            alt="Contact boutique banner" 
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
              Contact Saanjya
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">
              Schedule Your Visit
            </h1>
            <p className="font-sans text-xs md:text-sm tracking-widest text-accent-champagne/80 uppercase">
              Bespoke Studios • Custom Inquiries • Private Consultations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact content grid */}
      <section className="bg-bg-ivory py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Address, Hours, Info */}
          <div className="flex flex-col justify-between">
            <div>
              <SectionHeading 
                title="Bespoke Design Studio" 
                subtitle="Locate Us" 
                align="left"
              />
              
              <p className="font-sans text-sm text-dark-text/75 leading-relaxed mb-10 max-w-md">
                We welcome you to visit our luxury couture studio in Banjara Hills. To ensure we provide undivided designer attention, we recommend booking a slot in advance.
              </p>

              <div className="space-y-6 mb-10 font-sans text-xs md:text-sm text-dark-text/80">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-primary font-semibold mb-1">Hyderabad Atelier</h4>
                    <p className="text-xs leading-relaxed text-dark-text/60">
                      123 Couture Enclave, Road No. 4, Banjara Hills, Hyderabad, Telangana - 500034
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-primary font-semibold mb-1">Studio Telephone</h4>
                    <a href="tel:+919876543210" className="text-xs text-secondary font-semibold hover:text-primary transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-primary font-semibold mb-1">Email Inquiries</h4>
                    <a href="mailto:info@saanjyafashion.com" className="text-xs text-secondary font-semibold hover:text-primary transition-colors">
                      info@saanjyafashion.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-primary font-semibold mb-1">Atelier Hours</h4>
                    <p className="text-xs text-dark-text/60">Mon - Sat: 10:30 AM - 8:30 PM</p>
                    <p className="text-xs text-dark-text/60 font-semibold mt-0.5 text-secondary">Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mock/Stylized placeholder */}
            <div className="border border-secondary/20 p-4 bg-white relative aspect-video flex flex-col justify-end overflow-hidden group">
              {/* Map background image mock */}
              <div className="absolute inset-0 bg-primary/5 opacity-80 z-0">
                {/* Visual mesh mock */}
                <div className="w-full h-full bg-[radial-gradient(#D4AF37_1.5px,transparent_1.5px)] [background-size:16px_16px] group-hover:scale-105 transition-transform duration-700" />
              </div>
              
              <div className="relative z-10 bg-bg-ivory/95 border border-secondary/25 p-4 max-w-xs shadow-md">
                <span className="font-sans text-[9px] tracking-widest text-secondary uppercase font-bold block mb-1">Studio Atelier</span>
                <h4 className="font-serif text-base text-primary font-semibold">Saanjya Fashion</h4>
                <p className="font-sans text-[10px] text-dark-text/60 mt-1">Banjara Hills, Hyderabad</p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-block mt-3 text-[10px] font-sans font-bold tracking-widest text-secondary hover:text-primary uppercase"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="bg-white border border-secondary/15 p-8 md:p-10 shadow-sm relative">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-center mb-8">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-secondary font-bold block mb-1">
                    Book Consultation
                  </span>
                  <h3 className="font-serif text-2xl text-primary font-medium">
                    Atelier Booking Form
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1 block">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-bg-ivory/40 border border-secondary/20 py-2 px-3 text-sm focus:outline-none focus:border-primary transition-colors text-dark-text"
                      placeholder="Devi Singh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1 block">Phone</label>
                      <input
                        type="tel"
                        required
                        className="w-full bg-bg-ivory/40 border border-secondary/20 py-2 px-3 text-sm focus:outline-none focus:border-primary transition-colors text-dark-text"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1 block">Email</label>
                      <input
                        type="email"
                        required
                        className="w-full bg-bg-ivory/40 border border-secondary/20 py-2 px-3 text-sm focus:outline-none focus:border-primary transition-colors text-dark-text"
                        placeholder="devi@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1 block">Design Service Needed</label>
                    <select
                      className="w-full bg-bg-ivory/40 border border-secondary/20 py-2 px-3 text-sm focus:outline-none focus:border-primary transition-colors text-dark-text cursor-pointer"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="Bridal Lehengas">Bridal Lehengas</option>
                      <option value="Wedding Gowns">Wedding Gowns</option>
                      <option value="Bridal Blouses">Bridal Blouses & Patterns</option>
                      <option value="Maggam Work">Maggam / Aari Embroidery</option>
                      <option value="Custom Tailoring">Custom Boutique Tailoring</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1 block">Preferred Date</label>
                    <input
                      type="date"
                      required
                      className="w-full bg-bg-ivory/40 border border-secondary/20 py-2 px-3 text-sm focus:outline-none focus:border-primary transition-colors text-dark-text cursor-pointer"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1 block">Message & Design Notes</label>
                    <textarea
                      rows="3"
                      className="w-full bg-bg-ivory/40 border border-secondary/20 p-3 text-sm focus:outline-none focus:border-primary transition-colors text-dark-text"
                      placeholder="Tell us about your wedding dress details..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <LuxuryButton
                    type="submit"
                    variant="primary"
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? 'Submitting Reservation...' : 'Request Consultation'}
                  </LuxuryButton>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center justify-center"
              >
                <CheckCircle className="w-16 h-16 text-secondary mb-4 animate-pulse" />
                <h4 className="font-serif text-2xl text-primary font-medium mb-3">
                  Consultation Logged
                </h4>
                <p className="font-sans text-xs md:text-sm text-dark-text/70 mb-8 max-w-xs leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your appointment request has been submitted. Our designer will call you back shortly.
                </p>
                <LuxuryButton onClick={handleReset} variant="outline" className="w-36">
                  Reset Form
                </LuxuryButton>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
