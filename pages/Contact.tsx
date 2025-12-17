import React from 'react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';

const Contact: React.FC = () => {
  return (
    <>
      <SEO title="Contact Us" description="Get in touch with the ParkNow support team." />
      
      {/* SECTION 1: HERO - Matches Home/Locations design with correct padding */}
      <section className="relative bg-gradient-to-br from-dark via-[#0f4c4c] to-primary pt-40 pb-24 lg:pt-52 lg:pb-36 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>

        <div className="container mx-auto px-4 relative z-10 text-center max-w-[1100px]">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-secondary backdrop-blur-sm shadow-lg mb-6 animate-fade-in-up">
                <i className="fas fa-headset"></i> 24/7 Support
            </span>
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
                Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                We're here to help. Reach out to our team for support or inquiries.
            </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <div className="grid md:grid-cols-2 gap-12">
                
                <div className="space-y-8">
                    <SectionHeading 
                        badge="Contact Info"
                        title="Reach Out"
                        subtitle="Multiple ways to connect with us."
                        centered={false}
                    />
                    
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-primary/10 p-4 rounded-full text-primary">
                            <i className="fas fa-envelope text-xl"></i>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-dark">Email Us</h3>
                            <p className="text-gray-600 font-medium">info@parknow.pk</p>
                            <p className="text-xs text-gray-400 mt-1">Response within 2 hours</p>
                        </div>
                    </div>
                    
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-primary/10 p-4 rounded-full text-primary">
                            <i className="fas fa-phone-alt text-xl"></i>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-dark">Call Us</h3>
                            <p className="text-gray-600 font-medium">+92-300-1234567</p>
                            <p className="text-xs text-gray-400 mt-1">Mon-Sat, 9am - 9pm</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-[#25D366]/10 p-4 rounded-full text-[#25D366]">
                            <i className="fab fa-whatsapp text-2xl"></i>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-dark">WhatsApp</h3>
                            <p className="text-gray-600 font-medium">+92-300-1234567</p>
                            <p className="text-xs text-gray-400 mt-1">24/7 Quick Support</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 relative">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full -z-0"></div>
                    <h2 className="font-heading font-bold text-3xl mb-6 text-dark relative z-10">Send a Message</h2>
                    <form className="space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase">Name</label>
                                <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase">Phone</label>
                                <input type="text" placeholder="0300-1234567" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                            <input type="email" placeholder="you@example.com" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" />
                        </div>
                        <div className="space-y-1">
                             <label className="text-xs font-bold text-gray-500 uppercase">Message</label>
                            <textarea rows={4} placeholder="How can we help you?" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all"></textarea>
                        </div>
                        <button className="w-full bg-gradient-to-r from-primary to-[#0f4c4c] hover:from-primary-light hover:to-primary text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-lg">Send Message</button>
                    </form>
                </div>

            </div>
        </div>
      </section>
    </>
  );
};

export default Contact;