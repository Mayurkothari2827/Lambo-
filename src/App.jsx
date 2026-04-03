import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Menu, X } from 'lucide-react';
import Lenis from 'lenis';
import './App.css';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Initialize Lenis for smooth heavy scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      lerp: 0.05,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Navbar scroll hide/show effect logic
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero Section Parallax & Text Sequence
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroBgScale = useTransform(heroProgress, [0, 1], [1, 1.5]);
  const heroBgOpacity = useTransform(heroProgress, [0, 0.8, 1], [1, 0.3, 0]);

  // Break text sequence: "This is not a car." -> "This is a statement." -> "This is Lamborghini."
  const text1Opacity = useTransform(heroProgress, [0, 0.15, 0.25, 0.35], [0, 1, 1, 0]);
  const text2Opacity = useTransform(heroProgress, [0.35, 0.5, 0.6, 0.7], [0, 1, 1, 0]);
  const text3Opacity = useTransform(heroProgress, [0.7, 0.85, 0.95, 1], [0, 1, 1, 0]);

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="logo-container">
          <img src="/logo.png" alt="Lamborghini" className="logo" />
        </div>
        <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#story" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Story</a>
          <a href="#models" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Models</a>
          <a href="#experience" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Experience</a>
        </div>
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Hero Dummy scroller to drive sticky parallax */}
      <div className="hero-spacer" ref={heroRef}>
        <div className="hero">
          <motion.video 
            className="hero-video" 
            src="/Lambo1.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{ scale: heroBgScale, opacity: heroBgOpacity }}
          />
          <motion.div 
            className="hero-overlay"
            style={{ opacity: heroBgOpacity }}
          />
          <div className="hero-content">
             <motion.h1 className="hero-text" style={{ opacity: text1Opacity, y: useTransform(heroProgress, [0, 0.15], [50, 0]) }}>
                This is not a car.
             </motion.h1>
             <motion.h1 className="hero-text" style={{ opacity: text2Opacity, y: useTransform(heroProgress, [0.35, 0.5], [50, 0]) }}>
                This is a statement.
             </motion.h1>
             <motion.h1 className="hero-text" style={{ opacity: text3Opacity, y: useTransform(heroProgress, [0.7, 0.85], [50, 0]) }}>
                This is Lamborghini.
             </motion.h1>
          </div>
        </div>
      </div>

      <div className="story-wrapper" id="story">
        {/* Story Section 1 */}
        <section className="story-section">
          <motion.div 
            className="story-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="story-title">Unleash the Beast</h2>
            <p className="story-desc">
              Raw, untamed, and uncompromising. Every edge, every curve is sculpted for maximum aerodynamic efficiency and breathtaking presence on the asphalt.
            </p>
          </motion.div>
          <motion.div 
            className="story-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8 }}
          >
            <motion.img 
              src="/purple1.jpg" 
              alt="Lamborghini Purple - Unleash the Beast" 
              className="story-image"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </motion.div>
        </section>

        {/* Story Section 2 (Reverse) */}
        <section className="story-section reverse">
          <motion.div 
            className="story-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="story-title">Crafted to Dominate</h2>
            <p className="story-desc">
              A masterclass in Italian design and engineering. The aggressive stance is not merely aesthetic—it is a visual declaration of intent.
            </p>
          </motion.div>
          <motion.div 
            className="story-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8 }}
          >
            <motion.img 
              src="/purple2.jpg" 
              alt="Lamborghini Purple - Crafted to Dominate" 
              className="story-image"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </motion.div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="features-section" id="models">
          <div className="features-grid">
            <motion.div 
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="feature-label">Heartbeat</div>
              <div className="feature-value">V12</div>
              <div className="feature-label">Naturally Aspirated Engine</div>
            </motion.div>
            <motion.div 
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="feature-label">Acceleration</div>
              <div className="feature-value">2.9s</div>
              <div className="feature-label">0–100 km/h</div>
            </motion.div>
            <motion.div 
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="feature-label">Velocity</div>
              <div className="feature-value">350+</div>
              <div className="feature-label">Top Speed (km/h)</div>
            </motion.div>
          </div>
        </section>

        {/* Parallax Break Section */}
        <section className="break-section">
          <div className="break-bg"></div>
          <motion.div 
            className="break-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "0px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="break-title">Precision Meets Power</h2>
          </motion.div>
        </section>

        {/* Final CTA */}
        <section className="cta-section" id="experience">
          <motion.h2 
            className="cta-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Experience the Machine
          </motion.h2>
          <motion.button 
            className="cta-btn"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore Models <ChevronRight style={{display: 'inline', verticalAlign: 'middle', marginLeft: '8px'}} size={20}/>
          </motion.button>
        </section>
        {/* Footer */}
        <footer className="footer">
          <div className="footer-left">
            <img src="/logo.png" alt="Lamborghini" className="footer-logo" />
          </div>
          <div className="footer-right">
            <p className="copyright-text">© 2025 Mayur Kothari. Built with lots of 🏎️</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
