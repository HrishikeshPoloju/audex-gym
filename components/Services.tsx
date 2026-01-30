
import React from 'react';
import { Dumbbell, Users, Target, Clock, Flame, HelpCircle } from 'lucide-react';
import { SERVICES } from '../constants';

const IconMap: Record<string, any> = {
  Dumbbell,
  Users,
  Target,
  Clock,
  Flame
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#111111] border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-red-600 tracking-widest uppercase mb-4">What We Offer</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Professional Training Programs</h3>
          <p className="text-gray-400 text-lg">
            We offer diverse programs designed to meet you where you are and take you where you want to go.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = IconMap[service.icon] || HelpCircle;
            return (
              <div 
                key={service.id} 
                className="p-8 bg-white/5 rounded-xl border border-white/10 hover:border-red-600/50 transition-all group"
              >
                <div className="w-14 h-14 bg-red-600/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                  <Icon className="w-7 h-7 text-red-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{service.title}</h4>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
