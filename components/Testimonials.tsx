
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-red-600 tracking-widest uppercase mb-4">Results</h2>
          <h3 className="text-4xl font-extrabold text-white mb-6">Success Stories from Metropolis</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-8 bg-white/5 rounded-xl border border-white/10 relative">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5" />
              
              <div className="flex mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-red-600 fill-red-600" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 italic text-lg leading-relaxed">
                "{t.content}"
              </p>
              
              <div>
                <h4 className="text-white font-bold">{t.name}</h4>
                <p className="text-red-500 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
