
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ChatAssistant from './components/ChatAssistant';
import VoiceAssistant from './components/VoiceAssistant';

const App: React.FC = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);

  const openBooking = () => setIsBookingModalOpen(true);
  const closeBooking = () => setIsBookingModalOpen(false);

  const openVoice = () => setIsVoiceAssistantOpen(true);
  const closeVoice = () => setIsVoiceAssistantOpen(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 flex flex-col">
      <Header onBookingClick={openBooking} onVoiceClick={openVoice} />
      
      <main className="flex-grow">
        <Hero onBookingClick={openBooking} onVoiceClick={openVoice} />
        <About />
        <Services />
        <WhyChooseUs />
        <Pricing onBookingClick={openBooking} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {isBookingModalOpen && <BookingModal onClose={closeBooking} />}
      {isVoiceAssistantOpen && <VoiceAssistant onClose={closeVoice} />}
      
      {/* Smart Assistant for Personalized Recommendations */}
      <ChatAssistant />
    </div>
  );
};

export default App;
