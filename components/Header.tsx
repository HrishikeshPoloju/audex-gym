
import React, { useState, useEffect } from 'react';
import { Menu, X, Mic } from 'lucide-react';

interface HeaderProps {
  onBookingClick: () => void;
  onVoiceClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onBookingClick, onVoiceClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Location', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <span className="text-2xl font-extrabold tracking-tighter text-white">
              IRON<span className="text-red-600">CORE</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-red-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <button 
              onClick={onVoiceClick}
              className="flex items-center text-sm font-bold text-white hover:text-red-500 transition-colors"
            >
              <Mic className="w-4 h-4 mr-2" />
               Call Reception
            </button>
            <button 
              onClick={onBookingClick}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-md font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20"
            >
              BOOK A FREE SESSION
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden fixed inset-0 bg-[#0a0a0a] z-40 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full pt-20 px-6">
          <div className="space-y-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-2xl font-bold text-white"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10 space-y-4">
            <button 
              onClick={() => {
                setIsMenuOpen(false);
                onVoiceClick();
              }}
              className="flex items-center justify-center w-full border border-white/20 text-white py-4 rounded-md font-bold text-lg"
            >
              <Mic className="w-5 h-5 mr-3" />
              Call Reception
            </button>
            <button 
              onClick={() => {
                setIsMenuOpen(false);
                onBookingClick();
              }}
              className="w-full bg-red-600 text-white py-4 rounded-md font-bold text-lg"
            >
              BOOK A FREE SESSION
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
