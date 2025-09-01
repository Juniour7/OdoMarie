import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NewsletterPopup from './components/NewsletterPopup';
import Accueil from './pages/Accueil';
import Filmographie from './pages/Filmographie';
import Biographie from './pages/Biographie';
import Merch from './pages/Merch';
import Contact from './pages/Contact';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('odo-marie-visited');
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    localStorage.setItem('odo-marie-visited', 'true');
  };

  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Header />
        <ScrollToTop />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/filmographie" element={<Filmographie />} />
            <Route path="/biographie" element={<Biographie />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>

        <Footer />
        
        <NewsletterPopup 
          isOpen={showPopup} 
          onClose={handleClosePopup} 
        />
      </div>
    </Router>
  );
}

export default App;