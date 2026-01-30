
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#111111]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Section */}
          <div>
            <h2 className="text-sm font-bold text-red-600 tracking-widest uppercase mb-4">Get In Touch</h2>
            <h3 className="text-4xl font-extrabold text-white mb-10">Find Your Strength Here</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mr-6 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Our Location</h4>
                  <p className="text-gray-400">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mr-6 flex-shrink-0">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call Us</h4>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gray-400 hover:text-red-500 transition-colors">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mr-6 flex-shrink-0">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-3">Gym Hours</h4>
                  <div className="space-y-1">
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between w-full max-w-[280px]">
                        <span className="text-gray-400">{h.day}</span>
                        <span className="text-white font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Map */}
            <div className="w-full h-64 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                alt="Map Preview" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale"
              />
              <div className="relative z-10 text-center">
                <MapPin className="w-10 h-10 text-red-600 mx-auto mb-4" />
                <p className="text-white font-bold mb-4">View on Google Maps</p>
                <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-md text-sm font-bold border border-white/10 backdrop-blur-sm transition-all">
                  Open Directions
                </button>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-white/5 p-10 rounded-2xl border border-white/10 shadow-xl">
            <h4 className="text-2xl font-bold text-white mb-6">Send Us a Message</h4>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input 
                    type="text" 
                    placeholder="John" 
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Doe" 
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">What can we help with?</label>
                <select className="w-full bg-[#0a0a0a] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors appearance-none">
                  <option>General Inquiry</option>
                  <option>Membership Questions</option>
                  <option>Personal Training</option>
                  <option>Billing Support</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  rows={4} 
                  placeholder="How can we help you reach your goals?"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-md shadow-lg shadow-red-600/10 transition-all transform active:scale-[0.98]"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
