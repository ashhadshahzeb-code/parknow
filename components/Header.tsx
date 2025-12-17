import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect for glassmorphism intensity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Locations', path: '/locations' },
    { name: 'Partners', path: '/partners' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 w-full flex justify-center transition-all duration-300 ${scrolled ? 'pt-4' : 'pt-6'}`}>
        <header 
        className={`w-[95%] max-w-7xl transition-all duration-300 rounded-2xl ${
            scrolled 
            ? 'bg-white/90 backdrop-blur-xl border border-white/50 shadow-lg py-3 px-6' 
            : 'bg-white/80 backdrop-blur-lg border border-white/40 shadow-md py-4 px-6'
        }`}
        >
        <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0" onClick={() => setIsMenuOpen(false)}>
                <img 
                src="https://www.dropbox.com/scl/fi/vj9ac0i41r46cyrl5ysxu/Untitled-design-1.png?rlkey=uzouaietmosx1f2w3tlc4kxmp&raw=1" 
                alt="ParkNow Logo" 
                className="h-10 md:h-12 w-auto object-contain hover:opacity-90 transition-opacity"
                />
            </Link>

            {/* Desktop Nav - Centered */}
            <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => (
                <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold tracking-wide transition-all duration-300 relative group ${
                    isActive(link.path) ? 'text-primary' : 'text-dark hover:text-primary'
                }`}
                >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-secondary transform origin-left transition-transform duration-300 ${isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                </Link>
            ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block flex-shrink-0">
                <button className="bg-gradient-to-r from-secondary to-yellow-500 hover:from-yellow-500 hover:to-secondary text-white font-heading font-bold py-2.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-sm">
                Download App
                </button>
            </div>

            {/* Mobile Toggle */}
            <button
            className="md:hidden text-2xl text-dark focus:outline-none p-2 rounded-lg hover:bg-gray-100/50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
            <div className="md:hidden mt-4 bg-white/95 backdrop-blur-xl border border-gray-100 shadow-xl rounded-xl overflow-hidden transition-all duration-300 animate-fade-in">
            <nav className="flex flex-col p-6 gap-4 text-center">
                {navLinks.map((link) => (
                <Link
                    key={link.name}
                    to={link.path}
                    className={`text-lg font-semibold block py-2 border-b border-gray-50 last:border-0 ${
                        isActive(link.path) ? 'text-primary' : 'text-gray-600'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                >
                    {link.name}
                </Link>
                ))}
                <button className="bg-secondary text-white font-bold py-4 rounded-xl w-full text-center shadow-lg mt-2">
                Download App
                </button>
            </nav>
            </div>
        )}
        </header>
    </div>
  );
};

export default Header;