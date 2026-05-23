import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Phone, Mail, Award, CheckCircle } from 'lucide-react';
import LuxuryButton from './LuxuryButton';

export default function BookAppointmentModal({ isOpen, onClose }) {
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
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Reset form after a small delay on success or keep it open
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
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/70 backdrop-blur-sm"
        >
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={handleReset} />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="bg-bg-ivory border-2 border-secondary/30 w-full max-w-lg md:max-w-xl overflow-hidden relative shadow-2xl z-10 flex flex-col max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 text-primary hover:text-secondary p-1 z-20 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="p-6 md:p-10 overflow-y-auto">
                <div className="text-center mb-8">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-secondary font-bold font-sans">
                    Reserve Your Consultation
                  </span>
                  <h3 className="font-serif text-3xl text-primary font-medium mt-1">
                    Book Couture Appointment
                  </h3>
                  <p className="font-sans text-xs text-dark-text/60 mt-2 max-w-sm mx-auto">
                    Collaborate with our designers to design the bridal dress of your dreams.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Name field */}
                  <div className="relative">
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 block">
                      Full Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        className="w-full bg-white border border-secondary/20 py-2.5 pl-10 pr-4 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-dark-text"
                        placeholder="Maharani Devi"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      <User className="absolute left-3.5 top-3 w-4 h-4 text-secondary/60" />
                    </div>
                  </div>

                  {/* Phone and Email side-by-side */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 block">
                        Phone Number
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          required
                          className="w-full bg-white border border-secondary/20 py-2.5 pl-10 pr-4 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-dark-text"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                        <Phone className="absolute left-3.5 top-3 w-4 h-4 text-secondary/60" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 block">
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          className="w-full bg-white border border-secondary/20 py-2.5 pl-10 pr-4 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-dark-text"
                          placeholder="bride@domain.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                        <Mail className="absolute left-3.5 top-3 w-4 h-4 text-secondary/60" />
                      </div>
                    </div>
                  </div>

                  {/* Services Selection */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 block">
                      Select Custom Bridal Service
                    </label>
                    <div className="relative">
                      <select
                        className="w-full bg-white border border-secondary/20 py-2.5 px-4 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-dark-text appearance-none cursor-pointer"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option value="Bridal Lehengas">Bridal Lehengas & Couture</option>
                        <option value="Wedding Gowns">Royal Wedding Gowns</option>
                        <option value="Bridal Blouses">Maggam & Designer Blouses</option>
                        <option value="Maggam Work">Maggam & Aari Work Customization</option>
                        <option value="Custom Tailoring">Premium Boutique Tailoring</option>
                      </select>
                      {/* Custom dropdown arrow */}
                      <span className="absolute right-4 top-4 border-l-4 border-r-4 border-t-4 border-transparent border-t-secondary pointer-events-none" />
                    </div>
                  </div>

                  {/* Date field */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 block">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        className="w-full bg-white border border-secondary/20 py-2.5 pl-10 pr-4 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-dark-text cursor-pointer"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                      <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-secondary/60" />
                    </div>
                  </div>

                  {/* Notes field */}
                  <div>
                    <label className="text-xs uppercase tracking-wider text-primary font-semibold mb-1.5 block">
                      Design Notes & Preferences (Optional)
                    </label>
                    <textarea
                      rows="3"
                      className="w-full bg-white border border-secondary/20 p-3 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-dark-text"
                      placeholder="Share your wedding theme, color preferences, or specific embroidery ideas..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-center">
                  <LuxuryButton
                    type="submit"
                    variant="primary"
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? 'Submitting Reservation...' : 'Request Invitation'}
                  </LuxuryButton>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-10 text-center flex flex-col items-center justify-center"
              >
                <CheckCircle className="w-16 h-16 text-secondary mb-6 animate-pulse" />
                <h3 className="font-serif text-3xl text-primary font-light mb-4">
                  Reservation Requested
                </h3>
                <p className="font-sans text-sm text-dark-text/80 max-w-sm mb-8 leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your luxury bridal consultation request has been logged. Our design consultant will contact you via phone within 24 hours to confirm your designer invitation.
                </p>
                <LuxuryButton onClick={handleReset} variant="outline" className="w-48">
                  Close Window
                </LuxuryButton>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
