import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BookAppointmentModal from './components/BookAppointmentModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Lehengas from './pages/Lehengas';
import Gowns from './pages/Gowns';
import Blouses from './pages/Blouses';
import MaggamWork from './pages/MaggamWork';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      
      {/* Visual background wrapper */}
      <div className="bg-bg-ivory min-h-screen flex flex-col justify-between selection:bg-secondary/30 selection:text-primary">
        
        {/* Navbar */}
        <Navbar onBookClick={() => setModalOpen(true)} />

        {/* Page Content Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onBookClick={() => setModalOpen(true)} />} />
            <Route path="/about" element={<About onBookClick={() => setModalOpen(true)} />} />
            <Route path="/lehengas" element={<Lehengas onBookClick={() => setModalOpen(true)} />} />
            <Route path="/gowns" element={<Gowns onBookClick={() => setModalOpen(true)} />} />
            <Route path="/blouses" element={<Blouses onBookClick={() => setModalOpen(true)} />} />
            <Route path="/maggam-work" element={<MaggamWork onBookClick={() => setModalOpen(true)} />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/testimonials" element={<Testimonials onBookClick={() => setModalOpen(true)} />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Sticky/Floating Interactions */}
        <FloatingWhatsApp />
        
        {/* Reservation Modal */}
        <BookAppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </Router>
  );
}
