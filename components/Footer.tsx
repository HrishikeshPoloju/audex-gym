
import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center space-x-2 mb-6">
              <span className="text-2xl font-extrabold tracking-tighter text-white">
                IRON<span className="text-red-600">CORE</span>
              </span>
            </a>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Metropolis' premier training facility dedicated to strength, performance, and real results. No hype, just the tools you need to succeed.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-500 hover:text-red-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-red-500 transition-colors">Training Programs</a></li>
              <li><a href="#pricing" className="text-gray-500 hover:text-red-500 transition-colors">Membership Plans</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-red-500 transition-colors">Find Location</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-red-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-500 hover:text-red-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-red-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-red-500 transition-colors">Guest Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-gray-500">
                {BUSINESS_INFO.address}
              </li>
              <li>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gray-500 hover:text-red-500 transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-500 hover:text-red-500 transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} IronCore Gym. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-gray-400">Privacy</a>
            <a href="#" className="hover:text-gray-400">Terms</a>
            <a href="#" className="hover:text-gray-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
