
import React from 'react';
import { Check } from 'lucide-react';
import { PRICING } from '../constants';

interface PricingProps {
  onBookingClick: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onBookingClick }) => {
  return (
    <section id="pricing" className="py-24 bg-[#111111] border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-red-600 tracking-widest uppercase mb-4">Membership</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Choose Your Commitment</h3>
          <p className="text-gray-400 text-lg">
            Simple pricing with no hidden fees. Select the plan that fits your lifestyle and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING.map((plan) => (
            <div 
              key={plan.id}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.isPopular 
                  ? 'bg-white/10 border-red-600 scale-105 z-10 shadow-2xl shadow-red-600/10' 
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
              <div className="flex items-baseline mb-8">
                <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                <span className="text-gray-500 ml-2">/{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-gray-300">
                    <Check className="w-5 h-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={onBookingClick}
                className={`w-full py-4 rounded-md font-bold text-sm transition-all ${
                  plan.isPopular 
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg' 
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                SELECT {plan.name.toUpperCase()}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            All memberships include a 14-day money-back guarantee. <br className="hidden md:block" />
            Student and Senior discounts available in-person with valid ID.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
