
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1000" 
                alt="Inside IronCore Gym" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-600/20 rounded-lg -z-0"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-b-2 border-right-2 border-red-600/30 rounded-br-lg -z-0"></div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-red-600 tracking-widest uppercase mb-4">Our Philosophy</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              A Gym Built on <br />Performance and Purpose.
            </h3>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Founded in {BUSINESS_INFO.founded}, IronCore Gym was created to fill a void in the local fitness scene: a facility that balances high-end equipment with a welcoming, result-oriented environment.
              </p>
              <p>
                We don't believe in flashy gimmicks. We believe in consistency, proper form, and the pursuit of a better version of yourself. {BUSINESS_INFO.award}.
              </p>
              <p>
                Our team consists of certified specialists in strength training, mobility, and fat loss, all dedicated to helping you reach your specific goals without the ego.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-3xl font-bold text-white mb-1">500+</p>
                <p className="text-sm text-gray-500">Active Members</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-3xl font-bold text-white mb-1">11+ Years</p>
                <p className="text-sm text-gray-500">In Business</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
