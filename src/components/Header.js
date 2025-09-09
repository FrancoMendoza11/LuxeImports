// components/Header.js
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/95 backdrop-blur-sm shadow-xl py-3' : 'bg-black/80 backdrop-blur-sm py-4'}`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter relative group">
            <span className="luxe-font text-white">LUXE</span>
            <span className="text-gray-400 luxe-font">IMPORTS</span>
            <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-shimmer"></div>
          </div>
          
          <nav className="hidden md:flex space-x-10">
            <a href="#products" className="relative group text-gray-300 hover:text-white transition-all duration-300">
              Productos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#about" className="relative group text-gray-300 hover:text-white transition-all duration-300">
              Nosotros
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="relative group text-gray-300 hover:text-white transition-all duration-300">
              Contacto
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>
          
          <button className="md:hidden focus:outline-none relative w-6 h-6" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className={`absolute top-1/2 left-0 w-6 h-0.5 bg-white transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'}`}></div>
            <div className={`absolute top-1/2 left-0 w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></div>
            <div className={`absolute top-1/2 left-0 w-6 h-0.5 bg-white transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'}`}></div>
          </button>
        </div>
        
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
          <div className="py-4 border-t border-gray-700">
            <a href="#products" className="block py-3 text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2" onClick={() => setIsMenuOpen(false)}>
              Productos
            </a>
            <a href="#about" className="block py-3 text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2" onClick={() => setIsMenuOpen(false)}>
              Nosotros
            </a>
            <a href="#contact" className="block py-3 text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2" onClick={() => setIsMenuOpen(false)}>
              Contacto
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;