import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { FAQItem } from '../types';
import ModernButton from '../components/ModernButton';
import SectionHeading from '../components/SectionHeading';

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs: FAQItem[] = [
    { question: "What is ParkNow and how does it work?", answer: "ParkNow is Pakistan's first smart parking app that allows drivers in Karachi to find, book, and pay for parking spots in real-time. Our app connects you with available parking spaces at malls, hospitals, restaurants, and commercial areas. Simply search for your destination, view available spots with live availability, book instantly, pay via JazzCash or Easypaisa, and navigate directly to your guaranteed parking space." },
    { question: "Where can I find parking using ParkNow in Karachi?", answer: "ParkNow has 100+ partner locations across Karachi including Shopping Malls (Dolmen, Lucky One), Hospitals (Aga Khan, South City), Restaurants (Port Grand, Do Darya), and Hotels. We operate in Clifton, DHA, Gulshan-e-Iqbal, Saddar, and PECHS." },
    { question: "How do I book parking online using ParkNow?", answer: "Download the app, enter your destination, view available spots, select your location and duration, pay via JazzCash/Easypaisa/Card, and receive instant confirmation. The entire process takes less than 60 seconds." },
    { question: "Can I pay for parking with JazzCash or Easypaisa?", answer: "Yes! ParkNow fully supports cashless parking payments through JazzCash, Easypaisa, Debit Cards, and Credit Cards. No cash needed." },
    { question: "Is my parking spot guaranteed after booking?", answer: "Absolutely! When you book parking with ParkNow, your spot is 100% guaranteed. Your reserved parking space is held exclusively for you and displays your booking code." },
    { question: "Can I book parking without downloading the app?", answer: "Yes! ParkNow offers WhatsApp parking booking. Simply save our number (+92-300-1234567) and send 'PARK [Location] [Date] [Time]' to book." },
    { question: "How much does parking cost with ParkNow?", answer: "Parking prices vary by location. Typical rates are: Malls (Rs. 60-100/hr), Hospitals (Rs. 50-80/hr), Restaurants (Rs. 50-100/hr). All prices are displayed transparently in the app." },
    { question: "What if I need to extend my parking time?", answer: "You can extend your parking directly from the ParkNow app under 'My Bookings'. Select your active booking, tap 'Extend Time', and pay the difference." },
    { question: "Is ParkNow available in cities other than Karachi?", answer: "Currently, ParkNow operates exclusively in Karachi. We are actively expanding to Lahore (Q2 2025) and Islamabad (Q3 2025)." },
    { question: "How can property owners partner with ParkNow?", answer: "Apply online at our website. We provide free site assessment and install all equipment at zero cost. You earn 30-35% revenue share from every booking." },
  ];

  return (
    <>
      <SEO title="Home" description="Find and book parking in Karachi instantly with Pakistan's first smart parking app." />
      
      {/* SECTION 1: HERO */}
      <section className="relative bg-gradient-to-br from-dark via-[#0f4c4c] to-primary pt-28 pb-12 md:pt-40 md:pb-24 lg:pt-52 lg:pb-36 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-primary/20 blur-[80px] md:blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-secondary/10 blur-[60px] md:blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="lg:w-1/2 space-y-6 lg:space-y-8 text-center lg:text-left">
              <div className="flex justify-center lg:justify-start">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/10 border border-white/20 text-[10px] sm:text-xs md:text-sm font-semibold text-secondary backdrop-blur-sm shadow-lg animate-fade-in-up">
                    <i className="fas fa-rocket"></i> Pakistan's #1 Smart Parking App
                  </span>
              </div>
              
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
                Find & Book <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400 relative">
                    Parking
                    <svg className="absolute w-full h-2 md:h-3 sm:h-4 -bottom-1 sm:-bottom-2 left-0 text-secondary opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" /></svg>
                </span> <br/>
                in Seconds
              </h1>
              
              <div className="space-y-6">
                 <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-light text-primary-lighter border-l-0 lg:border-l-4 border-secondary lg:pl-6 py-2 bg-gradient-to-r from-white/5 to-transparent rounded-lg lg:rounded-none">
                    Stop wasting time. Start parking smart.
                 </h2>
                 <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-lg mx-auto lg:mx-0">
                    Join 10,000+ drivers in Karachi who use ParkNow to find, book, and pay for parking spots instantly.
                 </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <ModernButton className="!text-xs !py-1 !leading-none" gap="gap-0">
                    <i className="fas fa-download"></i> Download Free App
                </ModernButton>
                
                <Link to="/locations" className="group relative px-6 py-3 md:px-8 md:py-4 font-heading font-bold text-white text-sm sm:text-base rounded-xl overflow-hidden transition-all duration-300 border border-white/30 hover:bg-white/10 flex items-center justify-center gap-3">
                  <i className="fas fa-map-marker-alt text-secondary"></i> Find Parking Near Me
                </Link>
              </div>
              
              <div className="pt-8 border-t border-white/10">
                  <p className="text-xs sm:text-sm text-gray-400 mb-3 uppercase tracking-widest font-bold">Trusted By</p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                      <span className="font-heading font-bold text-base sm:text-lg md:text-xl text-white">DOLMEN</span>
                      <span className="font-heading font-bold text-base sm:text-lg md:text-xl text-white">LUCKYONE</span>
                      <span className="font-heading font-bold text-base sm:text-lg md:text-xl text-white">AGA KHAN</span>
                  </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center lg:justify-end relative group perspective-1000 mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-secondary/20 blur-[50px] lg:blur-[80px] rounded-full animate-blob"></div>
              <img 
                src="https://www.dropbox.com/scl/fi/7o1orq5zw403te3rhmyne/Untitled-design.png?rlkey=rk6jpy1kgof07ihwwzmim4sq9&st=t0yv5d53&raw=1" 
                alt="ParkNow App Interface" 
                className="w-[85%] sm:w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-[120%] lg:scale-110 drop-shadow-2xl transition-transform duration-700 hover:scale-105 hover:rotate-1 object-contain origin-center lg:translate-x-10 relative z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM STATEMENT */}
      <section className="py-12 md:py-20 lg:py-24 bg-white relative">
        <div className="container mx-auto px-4 max-w-[1100px]">
          <SectionHeading 
             badge="The Problem"
             title="Karachi's Parking Crisis"
             subtitle="With over 4 million vehicles and limited space, finding a spot is a daily nightmare."
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-16 md:mb-20">
            {[
                { val: '4M+', label: 'Vehicles' },
                { val: '30%', label: 'Traffic Jam' },
                { val: '30 min', label: 'Wasted Daily' },
                { val: 'Zero', label: 'Smart System' },
                { val: '150 hrs', label: 'Lost / Year' },
                { val: 'Rs. 500', label: 'Fuel Loss' }
            ].map((stat, idx) => (
                <div key={idx} className="text-center p-4 md:p-6 bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                    <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary to-dark mb-1 md:mb-2">{stat.val}</div>
                    <div className="text-[10px] sm:text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
                <h3 className="text-xl sm:text-2xl font-bold text-dark mb-6 md:mb-8 relative inline-block">
                    The Daily Struggle
                    <span className="absolute -bottom-2 left-0 w-12 h-1 bg-red-500 rounded-full"></span>
                </h3>
                <div className="space-y-4 md:space-y-5">
                    {[
                        'Endless circling around Tariq Road & Clifton',
                        'Full parking lots at Dolmen & Lucky One Mall',
                        'No information about availability before arrival',
                        'Cash-only parking requiring exact change',
                        'Unsafe street parking with risk of theft',
                    ].map((pain, i) => (
                        <div key={i} className="flex items-start gap-3 md:gap-4 p-4 bg-red-50/50 rounded-xl border border-red-100 hover:bg-red-50 transition-colors">
                            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-red-100 flex-shrink-0 flex items-center justify-center text-red-500 mt-0.5">
                                <i className="fas fa-times text-[10px] md:text-xs"></i>
                            </div>
                            <span className="font-medium text-sm md:text-base text-gray-700">{pain}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="order-1 md:order-2 bg-gradient-to-br from-primary/5 to-primary/10 p-8 md:p-10 rounded-3xl border border-primary/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 md:w-40 h-32 md:h-40 bg-primary/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                    <i className="fas fa-quote-left text-3xl md:text-4xl text-primary/20 mb-4"></i>
                    <p className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-dark leading-relaxed mb-6">
                        "What if you could see available spots before leaving home, book online, and drive straight to your space?"
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="h-1 flex-grow bg-primary/20 rounded-full"></div>
                        <p className="font-bold text-primary text-base md:text-lg whitespace-nowrap">Enter ParkNow</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SOLUTION */}
      <section className="py-12 md:py-24 bg-primary-lighter overflow-hidden">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                <div className="md:w-1/2 relative">
                    <div className="absolute -inset-10 bg-gradient-to-r from-secondary/30 to-primary/30 blur-3xl rounded-full opacity-60"></div>
                    <img src="https://www.dropbox.com/scl/fi/2x9jvxq18woqvwx10fvap/Gemini_Generated_Image_8yyer88yyer88yye.png?rlkey=5k42kwlo7657x6cqla12qv3u7&st=mkehyr41&raw=1" alt="Smart Parking Solution" className="rounded-2xl shadow-2xl w-full relative z-10 hover:scale-[1.02] transition-transform duration-500 border-4 border-white" />
                </div>
                <div className="md:w-1/2">
                    <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">The Solution</span>
                    <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-dark mb-6 leading-tight">
                        Smart Parking for a <br/><span className="text-primary">Smarter Karachi</span>
                    </h2>
                    
                    <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-8">
                        ParkNow is Pakistan's first IoT-enabled parking platform. We connect drivers with real-time available parking spaces at malls, hospitals, and restaurants.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                        {[
                            { title: 'Real-Time IoT', desc: 'Live sensors update every second.' },
                            { title: 'Instant Booking', desc: 'Reserve spots in 3 taps.' },
                            { title: 'Cashless', desc: 'JazzCash, Easypaisa, Cards.' },
                            { title: 'Navigation', desc: 'Direct route to entrance.' }
                        ].map((feature, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-secondary text-lg flex-shrink-0">
                                    <i className="fas fa-check"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-dark text-base md:text-lg">{feature.title}</h4>
                                    <p className="text-xs md:text-sm text-gray-600">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <ModernButton className="shadow-xl">
                        Download ParkNow Free <i className="fas fa-arrow-right ml-2"></i>
                    </ModernButton>
                </div>
            </div>
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS */}
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <SectionHeading 
                badge="Simple Process"
                title="Book in 3 Easy Steps"
                subtitle="Find, Book, and Park in Under 60 Seconds."
            />

            <div className="grid md:grid-cols-3 gap-8 relative mt-12 md:mt-20">
                {/* Connecting Line */}
                <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-gradient-to-r from-gray-200 via-secondary to-gray-200 border-t border-b border-white z-0"></div>
                
                {[
                    { 
                        step: 1, 
                        icon: 'fa-search-location', 
                        title: 'Search & Find', 
                        desc: 'Open the app and enter destination. See nearby spots, live availability, and prices instantly.',
                        color: 'from-blue-400 to-blue-600'
                    },
                    { 
                        step: 2, 
                        icon: 'fa-mobile-alt', 
                        title: 'Book & Pay', 
                        desc: 'Select spot and duration. Pay securely via JazzCash, Easypaisa, or Card.',
                        color: 'from-secondary to-orange-500'
                    },
                    { 
                        step: 3, 
                        icon: 'fa-route', 
                        title: 'Navigate & Park', 
                        desc: 'Get Google Maps directions. Show QR code. Park in your guaranteed spot.',
                        color: 'from-green-400 to-green-600'
                    }
                ].map((item, i) => (
                    <div key={i} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-lg border border-gray-100 hover:-translate-y-4 transition-transform duration-300 relative z-10 group">
                        <div className={`w-20 h-20 md:w-24 md:h-24 mx-auto bg-gradient-to-br ${item.color} text-white rounded-3xl rotate-3 group-hover:rotate-6 transition-transform flex items-center justify-center text-3xl md:text-4xl mb-6 md:mb-8 shadow-lg border-4 border-white`}>
                            <i className={`fas ${item.icon}`}></i>
                        </div>
                        <h3 className="font-heading font-bold text-xl md:text-2xl mb-4 text-center text-dark">{item.title}</h3>
                        <p className="text-gray-600 text-center mb-4 leading-relaxed text-sm md:text-base">{item.desc}</p>
                    </div>
                ))}
            </div>

            <div className="mt-16 md:mt-20 bg-[#25D366]/10 border border-[#25D366]/20 rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 max-w-5xl mx-auto">
                <div className="flex items-center gap-4 md:gap-6 text-center md:text-left flex-col md:flex-row">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white text-2xl md:text-3xl flex-shrink-0 shadow-lg animate-bounce-slow">
                        <i className="fab fa-whatsapp"></i>
                    </div>
                    <div>
                        <h3 className="font-bold text-xl md:text-2xl text-dark mb-1">No App? Book via WhatsApp!</h3>
                        <p className="text-gray-600 text-base md:text-lg">Save <strong>+92-300-1234567</strong> and send "PARK".</p>
                    </div>
                </div>
                <button className="bg-[#25D366] hover:bg-green-600 text-white font-bold py-3 px-8 md:py-4 md:px-10 rounded-xl shadow-lg transition-all hover:scale-105 flex items-center gap-2 text-base md:text-lg">
                    Start Chat <i className="fas fa-comment-alt"></i>
                </button>
            </div>
        </div>
      </section>

      {/* SECTION 5: FEATURES */}
      <section className="py-12 md:py-24 bg-dark text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary rounded-full blur-[100px]"></div>
            <div className="absolute top-1/2 left-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <SectionHeading 
                badge="Premium Features"
                title="Why Karachi Chooses ParkNow"
                subtitle="Built for the chaos of the city. Designed for your peace of mind."
                dark={true}
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
                {[
                    { title: "Real-Time Availability", icon: "fa-wifi", desc: "Live spot tracking via IoT sensors. Never arrive to a full lot." },
                    { title: "Instant Booking", icon: "fa-bolt", desc: "Reserve up to 7 days in advance or on the spot." },
                    { title: "Cashless Payments", icon: "fa-credit-card", desc: "JazzCash, Easypaisa, Debit/Credit cards supported." },
                    { title: "Guaranteed Spots", icon: "fa-shield-alt", desc: "Your spot is yours. Period. No competition." },
                    { title: "Smart Navigation", icon: "fa-location-arrow", desc: "Google Maps integration guides you to the entrance." },
                    { title: "Flexible Duration", icon: "fa-clock", desc: "Hourly, daily, or custom. Extend time from app." },
                    { title: "Smart Reminders", icon: "fa-bell", desc: "Get alerts before expiry. Avoid fines." },
                    { title: "24/7 Availability", icon: "fa-moon", desc: "Book anytime. Support always available." },
                    { title: "Booking History", icon: "fa-history", desc: "Digital receipts for expense tracking." }
                ].map((feature, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-2">
                        <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary to-[#0f4c4c] rounded-xl flex items-center justify-center text-white text-xl md:text-2xl mb-4 md:mb-6 shadow-lg group-hover:scale-110 transition-transform">
                            <i className={`fas ${feature.icon}`}></i>
                        </div>
                        <h3 className="font-heading font-bold text-lg md:text-xl mb-2 md:mb-3 text-white group-hover:text-secondary transition-colors">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-sm md:text-base">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* NEW SECTION: APP UI SHOWCASE (FIXED OVERLAP) */}
      <section className="py-12 md:py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <SectionHeading 
                badge="App Showcase"
                title="A Look Inside"
                subtitle="Intuitive design. Powerful features. Complete control at your fingertips."
            />
            
            <div className="grid md:grid-cols-3 gap-12 items-start mt-12 md:mt-16">
                {/* Screen 1: Search */}
                <div className="group flex flex-col items-center">
                    <div className="bg-white p-2 md:p-3 rounded-[3rem] shadow-2xl border border-gray-100 relative z-10 transform transition-all duration-500 group-hover:-translate-y-4 group-hover:shadow-[0_20px_50px_rgba(13,110,110,0.15)] max-w-[90vw]">
                         <div className="rounded-[2.5rem] overflow-hidden bg-gray-900 h-[450px] sm:h-[550px] w-[240px] sm:w-[300px] relative border-[6px] border-gray-900 mx-auto">
                             {/* Notch Simulation */}
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 bg-black rounded-b-2xl z-20"></div>
                             
                             <img 
                                src="https://www.dropbox.com/scl/fi/jcwsvhrs06o6j5w3wwryv/Untitled-370-x-550-px-1.png?rlkey=gljslulyohd6ikl6yfr43zwh5&raw=1" 
                                alt="Search Parking Screen" 
                                className="w-full h-full object-contain bg-black"
                             />
                         </div>
                    </div>
                    {/* Text Outside to prevent overlap */}
                    <div className="text-center mt-8 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                         <h3 className="font-heading font-bold text-xl md:text-2xl text-dark mb-1">Smart Search</h3>
                         <p className="text-gray-500 font-medium text-sm md:text-base">Find nearby spots instantly.</p>
                    </div>
                </div>

                {/* Screen 2: Booking (Center Highlight) */}
                <div className="group flex flex-col items-center md:-mt-12 mt-8">
                    <div className="bg-dark p-2 md:p-3 rounded-[3rem] shadow-2xl border-4 border-secondary relative z-10 transform transition-all duration-500 group-hover:scale-105 max-w-[90vw]">
                         <div className="rounded-[2.5rem] overflow-hidden bg-gray-900 h-[480px] sm:h-[580px] w-[240px] sm:w-[300px] relative border-[6px] border-gray-900 mx-auto">
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 bg-black rounded-b-2xl z-20"></div>
                             <img 
                                src="https://www.dropbox.com/scl/fi/amnaocd2mqxk3txjxl04k/Untitled-370-x-550-px.png?rlkey=vo5sl826c81t10kt1nq2j3ekn&raw=1" 
                                alt="Booking Confirmation Screen" 
                                className="w-full h-full object-contain bg-black"
                             />
                         </div>
                    </div>
                    <div className="text-center mt-8">
                         <span className="inline-block bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full mb-2">FEATURED</span>
                         <h3 className="font-heading font-bold text-xl md:text-2xl text-dark mb-1">Instant Booking</h3>
                         <p className="text-gray-500 font-medium text-sm md:text-base">Secure your spot in seconds.</p>
                    </div>
                </div>

                {/* Screen 3: Navigation */}
                <div className="group flex flex-col items-center mt-8 md:mt-0">
                    <div className="bg-white p-2 md:p-3 rounded-[3rem] shadow-2xl border border-gray-100 relative z-10 transform transition-all duration-500 group-hover:-translate-y-4 group-hover:shadow-[0_20px_50px_rgba(13,110,110,0.15)] max-w-[90vw]">
                         <div className="rounded-[2.5rem] overflow-hidden bg-gray-900 h-[450px] sm:h-[550px] w-[240px] sm:w-[300px] relative border-[6px] border-gray-900 mx-auto">
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 bg-black rounded-b-2xl z-20"></div>
                             <img 
                                src="https://www.dropbox.com/scl/fi/iq76if1bf5osm4no6qzez/Untitled-370-x-550-px-2.png?rlkey=e2tmcalzo0xko7l7h5blarvbv&raw=1" 
                                alt="Navigation Screen" 
                                className="w-full h-full object-contain bg-black"
                             />
                         </div>
                    </div>
                    <div className="text-center mt-8 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                         <h3 className="font-heading font-bold text-xl md:text-2xl text-dark mb-1">Live Navigation</h3>
                         <p className="text-gray-500 font-medium text-sm md:text-base">Turn-by-turn guidance.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* SECTION 6: LOCATIONS */}
      <section className="py-12 md:py-24 bg-white">
          <div className="container mx-auto px-4 max-w-[1100px]">
            <SectionHeading 
                badge="Coverage"
                title="100+ Premium Locations"
                subtitle="We've partnered with Karachi's busiest destinations."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {[
                    { title: "Shopping Malls", icon: "fa-shopping-bag", color: "text-purple-600", bg: "bg-purple-50", items: [{n: "Dolmen Mall", p: "100"}, {n: "Lucky One", p: "100"}, {n: "Ocean Mall", p: "80"}] },
                    { title: "Hospitals", icon: "fa-hospital", color: "text-red-600", bg: "bg-red-50", items: [{n: "Aga Khan", p: "80"}, {n: "South City", p: "60"}, {n: "Ziauddin", p: "60"}] },
                    { title: "Restaurants", icon: "fa-utensils", color: "text-orange-600", bg: "bg-orange-50", items: [{n: "Port Grand", p: "100"}, {n: "Do Darya", p: "80"}, {n: "Kolachi", p: "80"}] },
                ].map((cat, i) => (
                    <div key={i} className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`p-3 md:p-4 ${cat.bg} ${cat.color} rounded-2xl text-xl md:text-2xl`}>
                                <i className={`fas ${cat.icon}`}></i>
                            </div>
                            <h3 className="font-bold text-xl md:text-2xl text-dark">{cat.title}</h3>
                        </div>
                        <ul className="space-y-3 md:space-y-4">
                            {cat.items.map((item, idx) => (
                                <li key={idx} className="flex justify-between items-center text-sm md:text-base border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                                    <span className="font-medium text-gray-700">{item.n}</span>
                                    <span className="font-bold text-primary bg-primary/5 px-2 py-1 rounded">Rs. {item.p}/hr</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mt-12 md:mt-16 text-center">
                <Link to="/locations" className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-8 md:py-4 md:px-10 rounded-xl transition-all duration-300 text-base md:text-lg">
                    View All Locations <i className="fas fa-arrow-right ml-2"></i>
                </Link>
            </div>
          </div>
      </section>

      {/* SECTION 7: PARTNERS */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-primary-lighter via-white to-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                <div className="lg:w-1/2">
                    <SectionHeading 
                        badge="For Business"
                        title="Monetize Your Parking Space"
                        subtitle="Turn empty concrete into cash. Zero investment required."
                        centered={false}
                    />

                    <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-10">
                        {[
                            'Zero Investment',
                            '35% Revenue Share',
                            'Real-Time Dashboard',
                            'Automated System'
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 md:gap-4">
                                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0 text-sm md:text-base">
                                    <i className="fas fa-check"></i>
                                </div>
                                <span className="font-bold text-dark text-base md:text-lg">{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-5 md:p-6 rounded-2xl border border-gray-200 shadow-sm inline-block">
                        <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-bold mb-1">Potential Earnings</div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl md:text-4xl font-extrabold text-dark">Rs. 8.4 Lakh</span>
                            <span className="text-gray-500 text-sm md:text-base">/ month</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-gray-400 mt-2">*Based on 100 spots at avg occupancy</p>
                    </div>
                </div>

                <div className="lg:w-1/2 bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl w-full max-w-md border-t-8 border-secondary relative">
                    <div className="absolute -top-6 -right-6 w-20 h-20 md:w-24 md:h-24 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-center text-xs md:text-sm shadow-lg transform rotate-12">
                        Become a<br/>Partner
                    </div>
                    <h3 className="font-bold text-2xl md:text-3xl text-dark mb-6 md:mb-8">Apply Now</h3>
                    <form className="space-y-4 md:space-y-5" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Business Name</label>
                            <input type="text" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Phone Number</label>
                            <input type="tel" className="w-full p-3 md:p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all" />
                        </div>
                        <ModernButton type="submit" className="w-full">
                            Submit Application
                        </ModernButton>
                    </form>
                </div>
            </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS (REDESIGNED) */}
      <section className="py-12 md:py-24 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50 pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <SectionHeading 
                badge="Testimonials"
                title="Drivers Love ParkNow"
                subtitle="Join thousands of happy drivers who save time every day."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {[
                    { text: "Finding parking at Dolmen used to be a nightmare. Now I book from home and drive straight in. Saved me hours!", author: "Ahmed Khan", loc: "DHA Karachi", role: "Daily Commuter", img: "1" },
                    { text: "As a doctor at Aga Khan, I can't waste time. ParkNow guarantees my spot every morning. Highly recommended.", author: "Dr. Fatima Shah", loc: "Clifton", role: "Doctor", img: "2" },
                    { text: "My mother loves the WhatsApp booking. She just sends a message and they handle it. Technology made simple.", author: "Sara Malik", loc: "PECHS", role: "Housewife", img: "3" },
                    { text: "The JazzCash payment is super smooth. No more searching for change at the gate. This is the future.", author: "Bilal Rashid", loc: "Gulshan", role: "Banker", img: "4" },
                    { text: "Real-time availability is accurate. If it says 0 spots, I don't go. Saves me the trip and the headache.", author: "Hassan Ali", loc: "Nazimabad", role: "Student", img: "5" },
                    { text: "Used it 50+ times. My spot is always there waiting. Guaranteed parking is real! Great support too.", author: "Ayesha Tariq", loc: "DHA Phase 6", role: "Entrepreneur", img: "6" }
                ].map((t, i) => (
                    <div key={i} className="bg-white p-6 md:p-8 rounded-[1.5rem] shadow-lg border-t-4 border-secondary/50 hover:border-secondary relative transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col h-full">
                        {/* Quote Icon */}
                        <div className="absolute top-6 right-8 text-gray-100 group-hover:text-primary/10 transition-colors">
                            <i className="fas fa-quote-right text-4xl md:text-6xl"></i>
                        </div>

                        {/* Rating */}
                        <div className="flex text-yellow-400 mb-4 md:mb-6 text-xs md:text-sm gap-1 relative z-10">
                            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                        </div>

                        {/* Content */}
                        <p className="text-gray-600 mb-6 md:mb-8 italic relative z-10 text-base md:text-lg leading-relaxed flex-grow">"{t.text}"</p>

                        {/* User Profile */}
                        <div className="flex items-center gap-3 md:gap-4 mt-auto border-t border-gray-100 pt-4 md:pt-6">
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 p-0.5 border border-gray-200">
                                <img src={`https://i.pravatar.cc/150?u=parknow_${t.img}`} alt={t.author} className="w-full h-full rounded-full object-cover" />
                            </div>
                            <div>
                                <div className="font-bold text-dark text-base md:text-lg leading-tight">{t.author}</div>
                                <div className="text-[10px] md:text-xs text-gray-500 font-medium">{t.role} • <span className="text-primary font-bold">{t.loc}</span></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-12 md:mt-16 text-center">
                 <div className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium text-gray-600">
                     <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                     Trusted by 10,000+ drivers in Karachi
                 </div>
            </div>
        </div>
      </section>

      {/* SECTION 9: DOWNLOAD APP CTA */}
      <section className="py-12 md:py-24 bg-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 blur-[150px] rounded-full"></div>
        
        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <SectionHeading 
                title="Get the App Today"
                subtitle="It's 100% Free! Join 10,000+ smart drivers."
                dark={true}
            />
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6 mb-8 md:mb-12">
                <button className="bg-white text-dark px-6 py-3 md:px-8 md:py-4 rounded-xl flex items-center gap-3 md:gap-4 hover:bg-gray-100 transition-all hover:scale-105 w-full sm:w-auto md:w-72 justify-start shadow-xl">
                    <i className="fab fa-google-play text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-green-500 to-green-700"></i>
                    <div className="text-left">
                        <div className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">GET IT ON</div>
                        <div className="font-heading font-bold text-lg md:text-xl leading-none">Google Play</div>
                    </div>
                </button>
                <button className="bg-white text-dark px-6 py-3 md:px-8 md:py-4 rounded-xl flex items-center gap-3 md:gap-4 hover:bg-gray-100 transition-all hover:scale-105 w-full sm:w-auto md:w-72 justify-start shadow-xl">
                    <i className="fab fa-apple text-3xl md:text-4xl text-black"></i>
                    <div className="text-left">
                        <div className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">Download on the</div>
                        <div className="font-heading font-bold text-lg md:text-xl leading-none">App Store</div>
                    </div>
                </button>
            </div>

            <div className="inline-block bg-white/5 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/10">
                <p className="text-xs md:text-sm font-mono mb-2 text-gray-300">Prefer web?</p>
                <Link to="/locations" className="text-secondary hover:text-white font-bold text-lg md:text-xl transition-colors">www.parknow.pk/book</Link>
            </div>
        </div>
      </section>

      {/* SECTION 10: FAQ */}
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <SectionHeading 
                badge="Support"
                title="Frequently Asked Questions"
                subtitle="Got questions? We've got answers."
            />
            
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === index ? 'border-primary shadow-lg bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                        <button 
                            className="w-full p-5 md:p-6 text-left font-bold text-dark flex justify-between items-center focus:outline-none"
                            onClick={() => toggleFaq(index)}
                        >
                            <span className="text-base md:text-lg pr-4">{faq.question}</span>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${openFaq === index ? 'bg-primary text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
                                <i className="fas fa-chevron-down"></i>
                            </span>
                        </button>
                        <div className={`transition-all duration-300 overflow-hidden ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="p-5 md:p-6 pt-0 text-gray-600 leading-relaxed text-base md:text-lg">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section className="py-16 md:py-28 bg-gradient-to-r from-secondary to-orange-500 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-6 md:mb-8 drop-shadow-md leading-tight">
                Ready to Never Worry <br/> About Parking Again?
            </h2>
            <p className="text-white/90 text-base md:text-lg lg:text-xl mb-10 md:mb-12 max-w-2xl mx-auto font-medium">
                Join the smart parking revolution. Find, book, and park in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
                <ModernButton className="bg-dark shadow-2xl hover:shadow-black/30 border-2 border-white/20 w-full sm:w-auto">
                    Download ParkNow Free
                </ModernButton>
                <Link to="/partners" className="bg-white/10 backdrop-blur-md border-2 border-white text-white font-bold py-3 px-8 md:py-4 md:px-10 rounded-xl hover:bg-white hover:text-secondary transition-all text-base md:text-lg flex items-center justify-center w-full sm:w-auto">
                    Become a Partner
                </Link>
            </div>
            
            <div className="mt-12 md:mt-16 flex justify-center gap-6 md:gap-10 text-white font-bold opacity-80 text-sm md:text-base flex-wrap">
                <a href="mailto:info@parknow.pk" className="hover:opacity-100 hover:scale-105 transition-all"><i className="fas fa-envelope mr-2"></i> info@parknow.pk</a>
                <a href="#" className="hover:opacity-100 hover:scale-105 transition-all"><i className="fab fa-whatsapp mr-2"></i> +92-300-1234567</a>
            </div>
        </div>
      </section>
    </>
  );
};

export default Home;
