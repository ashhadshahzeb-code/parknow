import React from 'react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';

const About: React.FC = () => {
  return (
    <>
      <SEO title="About Us" description="Learn about ParkNow's mission to solve Karachi's parking crisis." />
      
      {/* Updated Hero with more padding for header and modern styling */}
      <section className="bg-gradient-to-br from-dark via-[#0f4c4c] to-primary text-white pt-40 pb-24 lg:pt-52 lg:pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-secondary backdrop-blur-sm shadow-lg mb-6">
                <i className="fas fa-info-circle"></i> Our Story
            </span>
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">ParkNow</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                Transforming Urban Parking in Pakistan through Innovation.
            </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <SectionHeading 
                badge="Origins"
                title="Our Story"
                subtitle="From frustration to innovation."
            />
            <div className="prose prose-lg text-gray-600 mx-auto text-lg leading-relaxed">
                <p className="mb-6">
                    ParkNow was born from a simple frustration that every Karachi driver knows too well – the endless search for parking. In a city of over 15 million people and 4 million vehicles, finding a parking spot had become a daily battle.
                </p>
                <p className="mb-6">
                    In 2025, a team of passionate technologists came together with one mission: to bring smart parking to Pakistan. We believed that technology could transform the chaotic parking landscape of Karachi into an organized system.
                </p>
                <div className="bg-primary/5 p-8 rounded-2xl border-l-4 border-primary my-8">
                     <p className="italic font-medium text-dark">
                         "Today, ParkNow is Pakistan's first IoT-enabled smart parking platform, connecting thousands of drivers with parking spaces at malls, hospitals, and restaurants."
                     </p>
                </div>
            </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-[1100px] grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-[2rem] shadow-xl border-t-4 border-secondary hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary text-3xl mb-6">
                    <i className="fas fa-bullseye"></i>
                </div>
                <h3 className="font-heading font-bold text-3xl text-dark mb-4">Our Mission</h3>
                <p className="text-gray-600 text-lg leading-relaxed">To transform Karachi's chaotic parking landscape into an organized, efficient, and stress-free experience by creating Pakistan's first smart parking network through strategic partnerships and innovative technology.</p>
            </div>
            <div className="bg-white p-10 rounded-[2rem] shadow-xl border-t-4 border-primary hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-3xl mb-6">
                    <i className="fas fa-eye"></i>
                </div>
                <h3 className="font-heading font-bold text-3xl text-dark mb-4">Our Vision</h3>
                <p className="text-gray-600 text-lg leading-relaxed">To become Pakistan's leading smart parking solution provider, expanding across major cities and contributing to smarter, cleaner urban infrastructure nationwide.</p>
            </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-[1100px]">
            <SectionHeading 
                badge="The People"
                title="Meet Our Team"
                subtitle="The minds behind the revolution."
            />
            
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                {[
                    {name: "Muhammad Talha", role: "CEO & SEO Lead", gender: "boy", username: "Talha"},
                    {name: "Ahmed Raza", role: "CTO & Tech Lead", gender: "boy", username: "Ahmed"},
                    {name: "Armana Batool", role: "Marketing Manager", gender: "girl", username: "Armana"},
                    {name: "Fatima Zehra", role: "Operations Lead", gender: "girl", username: "Fatima"},
                    {name: "Kissa Zehra", role: "Business Dev", gender: "girl", username: "Kissa"}
                ].map((member, i) => (
                    <div key={i} className="group text-center bg-gray-50 p-6 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
                        <div className="w-32 h-32 mx-auto rounded-full bg-white overflow-hidden mb-6 border-4 border-white shadow-md group-hover:scale-110 transition-transform">
                            <img 
                                src={`https://avatar.iran.liara.run/public/${member.gender}?username=${member.username}`} 
                                alt={member.name} 
                                className="w-full h-full object-cover" 
                            />
                        </div>
                        <h4 className="font-heading font-bold text-dark text-lg mb-1">{member.name}</h4>
                        <p className="text-sm text-primary font-medium uppercase tracking-wide">{member.role}</p>
                        
                        <div className="flex justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a href="#" className="text-gray-400 hover:text-primary"><i className="fab fa-linkedin"></i></a>
                            <a href="#" className="text-gray-400 hover:text-primary"><i className="fab fa-twitter"></i></a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </>
  );
};

export default About;