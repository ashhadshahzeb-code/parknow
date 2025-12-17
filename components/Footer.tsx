import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
                 <img 
                  src="https://www.dropbox.com/scl/fi/vj9ac0i41r46cyrl5ysxu/Untitled-design-1.png?rlkey=uzouaietmosx1f2w3tlc4kxmp&raw=1" 
                  alt="ParkNow Logo" 
                  className="h-10 w-auto object-contain brightness-0 invert"
                />
            </Link>
            <h5 className="font-bold text-lg mb-2 text-white">Pakistan's First Smart Parking Platform</h5>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Save Time. Find Space. Every Time. Find, book, and pay for parking in Karachi instantly.
            </p>
            <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary transition-colors"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary transition-colors"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary transition-colors"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-secondary relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-white hover:translate-x-1 transition-all inline-block">Home</Link></li>
              <li><Link to="/about" className="hover:text-white hover:translate-x-1 transition-all inline-block">About Us</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white hover:translate-x-1 transition-all inline-block">How It Works</Link></li>
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">Parking Locations</Link></li>
              <li><Link to="/partners" className="hover:text-white hover:translate-x-1 transition-all inline-block">For Partners</Link></li>
              <li><Link to="/contact" className="hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-secondary relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">Locations</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">Dolmen Mall Parking</Link></li>
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">Lucky One Mall Parking</Link></li>
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">Aga Khan Hospital Parking</Link></li>
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">Port Grand Parking</Link></li>
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">DHA Parking</Link></li>
              <li><Link to="/locations" className="hover:text-white hover:translate-x-1 transition-all inline-block">Clifton Parking</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-secondary relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <i className="fas fa-envelope text-secondary mt-1"></i>
                <span>info@parknow.pk</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-phone text-secondary mt-1"></i>
                <span>+92-300-1234567</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fab fa-whatsapp text-secondary mt-1"></i>
                <span>+92-300-1234567</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-secondary mt-1"></i>
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>

          {/* Download */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-secondary relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-8 after:h-0.5 after:bg-secondary">Get the App</h4>
            <div className="flex flex-col gap-3">
              <button className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 flex items-center gap-3 transition-colors group">
                <i className="fab fa-google-play text-2xl text-white group-hover:text-secondary transition-colors"></i>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400">GET IT ON</div>
                  <div className="text-sm font-bold text-white leading-none">Google Play</div>
                </div>
              </button>
              <button className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 flex items-center gap-3 transition-colors group">
                <i className="fab fa-apple text-2xl text-white group-hover:text-secondary transition-colors"></i>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400">Download on the</div>
                  <div className="text-sm font-bold text-white leading-none">App Store</div>
                </div>
              </button>
            </div>
            <div className="mt-6 pt-6 border-t border-white/10">
                 <p className="text-xs text-gray-400 mb-1">Book via WhatsApp:</p>
                 <p className="text-secondary font-bold font-mono">+92-300-1234567</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; 2025 ParkNow. All Rights Reserved. | Pakistan's First Smart Parking Solution</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                <Link to="/terms" className="hover:text-white transition-colors">Refund Policy</Link>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;