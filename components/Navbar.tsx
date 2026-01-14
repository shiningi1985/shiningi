import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 mix-blend-difference text-white ${
        isScrolled ? 'py-4 backdrop-blur-sm' : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter uppercase z-50">
          Shiningi Studio
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-12 text-sm font-medium tracking-widest uppercase items-center">
          <a href="#work" className="hover:opacity-50 transition-opacity">Work</a>
          <a href="#philosophy" className="hover:opacity-50 transition-opacity">Philosophy</a>
          <a href="#studio" className="hover:opacity-50 transition-opacity">Studio</a>
          <a href="#contact" className="hover:opacity-50 transition-opacity flex items-center gap-1">
            Contact <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black flex flex-col justify-center items-center space-y-8 text-2xl font-bold uppercase tracking-widest z-40">
            <a href="#work" onClick={() => setMobileMenuOpen(false)}>Work</a>
            <a href="#philosophy" onClick={() => setMobileMenuOpen(false)}>Philosophy</a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)}>Studio</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
        )}
      </div>
    </nav>
  );
};