export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Location {
  id: number;
  name: string;
  category: 'Malls' | 'Hospitals' | 'Restaurants' | 'Hotels' | 'Business';
  area: string;
  address: string;
  spots: number;
  price: number;
  rating: number;
  image: string;
  lat: number;
  lng: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
}