
import React from 'react';
import { ChevronRight, Mic } from 'lucide-react';

interface HeroProps {
  onBookingClick: () => void;
  onVoiceClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookingClick, onVoiceClick }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2070')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1 mb-6 bg-red-600/10 border border-red-600/30 rounded-full">
            <p className="text-red-500 text-sm font-bold tracking-wider uppercase">
              Premier Strength Facility in Metropolis
            </p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            REAL WORK.<br />
            <span className="text-red-600">REAL RESULTS.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
            Stop guessing and start progressing. IronCore Gym provides the expert coaching, advanced equipment, and supportive community you need to reach your peak potential.
          </p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onBookingClick}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-extrabold text-lg flex items-center justify-center transition-all shadow-xl shadow-red-600/20"
            >
              BOOK A FREE SESSION
              <ChevronRight className="ml-2 w-5 h-5" />
            </button>
            
            <button 
              onClick={onVoiceClick}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/10 px-8 py-4 rounded-md font-extrabold text-lg flex items-center justify-center transition-all backdrop-blur-sm"
            >
              <Mic className="mr-2 w-5 h-5" />
              Call Reception
            </button>
          </div>

          <div className="mt-12 flex items-center space-x-8 text-sm text-gray-400 font-medium">
            <div className="flex items-center">
              <span className="text-red-600 text-2xl font-bold mr-2">24/7</span> Access Available
            </div>
            <div className="flex items-center">
              <span className="text-red-600 text-2xl font-bold mr-2">15+</span> Certified Trainers
            </div>
          </div>
        </div>
      </div>
      
      {/* Decoration elements */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-red-600/5 blur-[120px] pointer-events-none"></div>
    </section>
  );
};

export default Hero;
