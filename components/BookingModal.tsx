
import React from 'react';
import { X, Calendar, User, Mail, Phone } from 'lucide-react';

interface BookingModalProps {
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-[#111111] w-full max-w-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-red-600 p-8 text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-3xl font-extrabold text-white mb-2">Book Your First Session</h2>
          <p className="text-red-100 font-medium">Free for all new local residents.</p>
        </div>
        
        <div className="p-8">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>
              
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="tel" 
                  placeholder="Phone Number"
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-red-600 transition-colors"
                />
              </div>

              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <select className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-red-600 transition-colors appearance-none">
                  <option className="bg-[#111111]">Select Preferred Time</option>
                  <option className="bg-[#111111]">Morning (5am - 9am)</option>
                  <option className="bg-[#111111]">Mid-day (10am - 2pm)</option>
                  <option className="bg-[#111111]">Evening (4pm - 8pm)</option>
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-4 rounded-lg shadow-xl shadow-red-600/20 transition-all transform active:scale-[0.98]">
                CLAIM MY FREE SESSION
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">
                By clicking, you agree to our Terms and privacy policy. We will contact you shortly to confirm your visit.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
