import React, { useState, useEffect, useRef } from 'react';
import SEO from '../components/SEO';
import { Location } from '../types';
import L from 'leaflet';
import SectionHeading from '../components/SectionHeading';

const Locations: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  
  const categories = ['All', 'Malls', 'Hospitals', 'Restaurants', 'Hotels', 'Business'];

  const locations: Location[] = [
    { 
      id: 1, 
      name: "Dolmen Mall Clifton", 
      category: "Malls", 
      area: "Clifton", 
      address: "Marine Drive, Block 4", 
      spots: 12, 
      price: 100, 
      rating: 4.8, 
      image: "https://www.shutterstock.com/shutterstock/videos/29819869/thumb/1.jpg?ip=x480", 
      lat: 24.829399, 
      lng: 67.033621 
    },
    { 
      id: 2, 
      name: "Lucky One Mall", 
      category: "Malls", 
      area: "Gulshan", 
      address: "Rashid Minhas Rd", 
      spots: 45, 
      price: 80, 
      rating: 4.7, 
      image: "https://d2liqplnt17rh6.cloudfront.net/coverImages/cover_87b87d3d-c99b-4cdc-891e-bed242c8bd58-181.jpeg", 
      lat: 24.932822, 
      lng: 67.086438 
    },
    { 
      id: 3, 
      name: "Aga Khan Hospital", 
      category: "Hospitals", 
      area: "Stadium Rd", 
      address: "National Stadium Rd", 
      spots: 5, 
      price: 50, 
      rating: 4.9, 
      image: "https://english.chitraltimes.com/wp-content/uploads/2024/04/AKUH-aga-khan-hospital-karachi-1.jpg", 
      lat: 24.892901, 
      lng: 67.074712 
    },
    { 
      id: 4, 
      name: "Port Grand", 
      category: "Restaurants", 
      area: "West Wharf", 
      address: "Jinnah Flyover", 
      spots: 22, 
      price: 150, 
      rating: 4.6, 
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Port_Grand_Karachi.JPG", 
      lat: 24.834419, 
      lng: 67.004068 
    },
    { 
      id: 5, 
      name: "Pearl Continental", 
      category: "Hotels", 
      area: "Civil Lines", 
      address: "Club Rd", 
      spots: 18, 
      price: 200, 
      rating: 4.8, 
      image: "https://images.trvl-media.com/lodging/1000000/530000/522900/522878/551d85d2.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill", 
      lat: 24.851722, 
      lng: 67.027042 
    },
    { 
      id: 6, 
      name: "I.I. Chundrigar", 
      category: "Business", 
      area: "Saddar", 
      address: "I.I. Chundrigar Rd", 
      spots: 0, 
      price: 60, 
      rating: 4.2, 
      image: "https://upload.wikimedia.org/wikipedia/commons/9/94/PK_Karachi_asv2020-02_img25_Chundrigar_Road.jpg", 
      lat: 24.8532, 
      lng: 67.0049 
    },
  ];

  const filtered = filter === 'All' ? locations : locations.filter(l => l.category === filter);

  // Initialize Map
  useEffect(() => {
    // Fix default icons for Leaflet in React/Webpack env
    // @ts-ignore
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });

    if (!mapRef.current) {
      const mapContainer = document.getElementById('map');
      if (mapContainer) {
        mapRef.current = L.map('map').setView([24.8607, 67.0011], 12); // Center of Karachi

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapRef.current);
      }
    }
  }, []);

  // Update Markers when filter changes
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    filtered.forEach(loc => {
      const marker = L.marker([loc.lat, loc.lng])
        .addTo(mapRef.current!)
        .bindPopup(`
          <div class="font-sans min-w-[200px]">
            <h3 class="font-bold text-dark text-lg mb-1">${loc.name}</h3>
            <p class="text-xs text-gray-500 mb-2">${loc.category} • ${loc.area}</p>
            <div class="flex justify-between items-center mb-3">
               <span class="font-bold text-sm ${loc.spots > 0 ? 'text-green-600' : 'text-red-500'}">
                 ${loc.spots > 0 ? `${loc.spots} Spots` : 'Full'}
               </span>
               <span class="text-sm font-semibold">Rs. ${loc.price}/hr</span>
            </div>
          </div>
        `);
      markersRef.current.push(marker);
    });

    // Fit bounds if there are markers
    if (markersRef.current.length > 0) {
      const group = L.featureGroup(markersRef.current);
      mapRef.current.fitBounds(group.getBounds().pad(0.1));
    }
  }, [filtered]);

  return (
    <>
      <SEO title="Parking Locations" description="Browse available parking spots at Karachi's top locations." />
      
      {/* SECTION 1: HERO - Updated padding and styling to match Home page */}
      <section className="relative bg-gradient-to-br from-dark via-[#0f4c4c] to-primary pt-40 pb-24 lg:pt-52 lg:pb-36 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4"></div>

        <div className="container mx-auto px-4 relative z-10 text-center max-w-[1100px]">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-semibold text-secondary backdrop-blur-sm shadow-lg mb-6 animate-fade-in-up">
                <i className="fas fa-map-marked-alt"></i> Coverage Map
            </span>
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
                Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">Locations</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                Find available spots at 100+ partner locations across Karachi.
            </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 max-w-[1100px]">
            
            <SectionHeading 
                badge="Explore"
                title="Find Your Spot"
                subtitle="Filter by category or browse the map to find parking near you."
            />

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-12 relative z-20">
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                            filter === cat 
                            ? 'bg-gradient-to-r from-secondary to-orange-500 text-white shadow-lg scale-105' 
                            : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-primary shadow-sm border border-gray-100'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start relative">
              
              {/* Map Container - Sticky on Desktop */}
              <div className="w-full lg:w-1/2 order-1 lg:order-1 h-[500px] lg:h-[calc(100vh-140px)] bg-gray-200 rounded-3xl shadow-xl overflow-hidden border-4 border-white lg:sticky lg:top-28 z-10">
                 <div id="map" className="w-full h-full z-0"></div>
              </div>

              {/* List Container - Scrollable */}
              <div className="w-full lg:w-1/2 order-2 lg:order-2">
                <div className="grid md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                    {filtered.map(loc => (
                        <div key={loc.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col hover:-translate-y-1 relative z-0">
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/0 transition-colors z-10"></div>
                                <img src={loc.image} alt={loc.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <span className="absolute top-4 left-4 z-20 bg-white/90 text-dark text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm shadow-sm">
                                    {loc.category}
                                </span>
                                <span className="absolute bottom-4 right-4 z-20 bg-dark/80 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                                    <i className="fas fa-star text-yellow-400"></i> {loc.rating}
                                </span>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-heading font-bold text-lg text-dark group-hover:text-primary transition-colors">{loc.name}</h3>
                                </div>
                                <p className="text-gray-500 text-sm mb-4 flex items-center gap-2">
                                    <i className="fas fa-map-marker-alt text-secondary"></i> 
                                    {loc.address}, {loc.area}
                                </p>
                                
                                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <div>
                                        <div className={`text-sm font-bold flex items-center gap-2 ${loc.spots > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className={`w-2 h-2 rounded-full ${loc.spots > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
                                            {loc.spots > 0 ? `${loc.spots} Spots Available` : 'Full'}
                                        </div>
                                        <div className="text-xs text-gray-400 mt-1">Rs. {loc.price}/hr</div>
                                    </div>
                                    <button 
                                        disabled={loc.spots === 0}
                                        className={`px-6 py-2 rounded-lg font-bold text-sm transition-all shadow-md ${
                                            loc.spots > 0 
                                            ? 'bg-primary text-white hover:bg-primary-light hover:shadow-lg hover:scale-105' 
                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        }`}
                                    >
                                        {loc.spots > 0 ? 'Book' : 'Full'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filtered.length === 0 && (
                      <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-300">
                        <i className="fas fa-search text-4xl mb-3 text-gray-300"></i>
                        <p>No locations found in this category.</p>
                      </div>
                    )}
                </div>
              </div>
            </div>

        </div>
      </section>
    </>
  );
};

export default Locations;