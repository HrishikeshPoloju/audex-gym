
import React from 'react';
import { ShieldCheck, HeartPulse, Trophy, BadgeCheck } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      title: 'Expert Guidance',
      desc: 'Our trainers are nationally certified and have an average of 8+ years of experience.',
      icon: BadgeCheck
    },
    {
      title: 'Top-Tier Equipment',
      desc: 'Equipped with Hammer Strength, Rogue, and Eleiko platforms for maximum performance.',
      icon: Trophy
    },
    {
      title: 'Hygiene Focused',
      desc: 'We pride ourselves on being the cleanest gym in town with hourly sanitation protocols.',
      icon: ShieldCheck
    },
    {
      title: 'Community Driven',
      desc: 'Join a group of like-minded individuals who motivate and support each other every day.',
      icon: HeartPulse
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-red-600 tracking-widest uppercase mb-4">The IronCore Advantage</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Why Dedicated Athletes Choose Us</h3>
            
            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="mr-6 mt-1">
                    <benefit.icon className="w-8 h-8 text-red-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{benefit.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative group">
            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=1000" 
                alt="Strength Training at IronCore" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Visual Callout */}
            <div className="absolute -bottom-8 -left-8 bg-red-600 p-8 rounded-lg shadow-xl max-w-[240px]">
              <p className="text-white text-lg font-bold italic">"No gimmicks, just hard work and great results."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
