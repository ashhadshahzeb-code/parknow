import React from 'react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ModernButton from '../components/ModernButton';

const HowItWorks: React.FC = () => {
  return (
    <>
      <SEO title="How It Works" description="Simple steps to book parking in Karachi." />
      
      {/* SECTION 1: HERO - Updated to match Home/About styles */}
      <section className="relative bg-gradient-to-br from-dark via-[#0f4c4c] to-primary pt-40 pb-24 lg:pt-52 lg:pb-36 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>

        <div className="container mx-auto px-4 relative z-10 text-center max-w-[1100px]">
             <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-secondary backdrop-blur-sm shadow-lg mb-6 animate-fade-in-up">
                <i className="fas fa-magic"></i> Simple Process
              </span>

            <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
                How <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">ParkNow</span> Works
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-10">
                Parking in Karachi Made Simple. Just 3 taps to your guaranteed spot.
            </p>
            
            <div className="flex justify-center">
                 <ModernButton>
                    <i className="fas fa-play"></i> Watch Video
                </ModernButton>
            </div>
        </div>
      </section>

      {/* SECTION 2: STEPS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-[1100px]">
             <SectionHeading
                badge="Step by Step"
                title="From App to Spot"
                subtitle="Your journey to a guaranteed parking spot."
            />

            <div className="max-w-4xl mx-auto space-y-8 mt-12 relative">
                {/* Vertical Line for Desktop */}
                <div className="hidden md:block absolute left-8 top-8 bottom-8 w-1 bg-gray-100 rounded-full"></div>

                {[
                    { step: 1, title: "Download & Open", text: "Download ParkNow from Google Play or App Store. Open the app and allow location access to find nearby spots." },
                    { step: 2, title: "Search Destination", text: "Enter your destination or browse nearby parking locations. See real-time availability, prices, and user ratings." },
                    { step: 3, title: "Select & Book", text: "Choose your preferred parking spot. Select duration (hourly or daily) and confirm your booking instantly." },
                    { step: 4, title: "Pay Securely", text: "Pay cashless via JazzCash, Easypaisa, or Credit/Debit card. Receive your digital parking ticket immediately." },
                    { step: 5, title: "Navigate & Park", text: "Get turn-by-turn directions to your spot. Show digital ticket at the entry gate. Park stress-free!" }
                ].map((item) => (
                    <div key={item.step} className="flex gap-8 items-start relative z-10 group bg-white p-6 rounded-2xl border border-transparent hover:border-gray-100 hover:shadow-lg transition-all duration-300">
                        <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-dark text-white font-heading font-bold text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ring-4 ring-white">
                            {item.step}
                        </div>
                        <div className="pt-2">
                            <h3 className="font-heading font-bold text-2xl text-dark mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">{item.text}</p>
                        </div>
                    </div>
                ))}

            </div>
        </div>
      </section>

      {/* SECTION 3: WHATSAPP CTA */}
      <section className="py-24 bg-primary-lighter text-center relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-[#25D366]/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <div className="inline-block p-4 rounded-full bg-[#25D366]/10 text-[#25D366] text-4xl mb-6 animate-bounce-slow">
                <i className="fab fa-whatsapp"></i>
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl mb-6 text-dark">Book via <span className="text-[#25D366]">WhatsApp</span></h2>
            <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
                Don't want to download the app? Simply message <span className="font-bold text-dark">"PARK"</span> to our WhatsApp number and our automated bot will help you book a spot instantly.
            </p>
            <button className="bg-[#25D366] text-white font-bold py-4 px-12 rounded-2xl flex items-center gap-3 mx-auto hover:bg-[#20b858] shadow-xl hover:shadow-green-500/30 transition-all hover:-translate-y-1 transform">
                <i className="fab fa-whatsapp text-2xl"></i>
                <span className="text-lg">Chat on WhatsApp</span>
            </button>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;