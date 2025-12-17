import React from 'react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';

const Partners: React.FC = () => {
  return (
    <>
      <SEO title="For Partners" description="Monetize your parking space with ParkNow." />
      
      {/* SECTION 1: HERO - Matches Home/Locations design */}
      <section className="relative bg-gradient-to-br from-dark via-[#0f4c4c] to-primary pt-40 pb-24 lg:pt-52 lg:pb-36 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>

        <div className="container mx-auto px-4 relative z-10 text-center max-w-[1100px]">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-secondary backdrop-blur-sm shadow-lg mb-6 animate-fade-in-up">
                <i className="fas fa-handshake"></i> Become a Partner
            </span>
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
                Partner with <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">ParkNow</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                Turn your empty parking spaces into a steady stream of passive income.
            </p>
        </div>
      </section>
      
      {/* SECTION 2: BENEFITS & FORM */}
      <section className="py-24 bg-gray-50 relative">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-start gap-16 max-w-[1100px]">
            {/* Left Content */}
            <div className="lg:w-1/2">
                <SectionHeading 
                    badge="Why Join Us?"
                    title="Monetize Your Space"
                    subtitle="Join Pakistan's largest parking network and start earning today."
                    centered={false}
                />
                
                <div className="space-y-6 mt-8">
                    {[
                        { title: "Zero Investment Required", desc: "We install all necessary hardware and signage at no cost to you." },
                        { title: "30-35% Revenue Share", desc: "Earn a significant percentage of every booking made at your location." },
                        { title: "Real-Time Analytics", desc: "Access a dedicated dashboard to track occupancy and earnings." },
                        { title: "Hassle-Free Operations", desc: "Our team handles customer support, maintenance, and marketing." }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl flex-shrink-0">
                                <i className="fas fa-check"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-dark text-lg mb-1">{item.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Right Content - Form */}
            <div className="lg:w-1/2 w-full">
                <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl border-t-8 border-secondary relative sticky top-28">
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-center text-sm shadow-lg transform rotate-12">
                        Fast<br/>Approval
                    </div>
                    
                    <h3 className="font-heading font-bold text-3xl text-dark mb-2">Apply Now</h3>
                    <p className="text-gray-500 mb-8">Fill out the form below and our team will contact you within 24 hours.</p>
                    
                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Business Name</label>
                                <input type="text" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="e.g. Dolmen Mall" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Contact Person</label>
                                <input type="text" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="Your Name" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Phone Number</label>
                            <input type="tel" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="+92-300-1234567" required />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Property Type</label>
                            <select className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all text-gray-600">
                                <option>Select Type...</option>
                                <option>Shopping Mall</option>
                                <option>Hospital</option>
                                <option>Restaurant</option>
                                <option>Hotel</option>
                                <option>Empty Plot</option>
                                <option>Commercial Building</option>
                            </select>
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Estimated Capacity</label>
                            <input type="number" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="Number of spots (e.g. 50)" />
                        </div>

                        <button type="submit" className="w-full bg-gradient-to-r from-secondary to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-lg">
                            Submit Application
                        </button>
                        
                        <p className="text-xs text-center text-gray-400 mt-4">
                            By submitting, you agree to our Terms of Service. Your data is secure.
                        </p>
                    </form>
                </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default Partners;