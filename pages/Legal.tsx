import React from 'react';
import SEO from '../components/SEO';
import { useLocation } from 'react-router-dom';

const Legal: React.FC = () => {
    const location = useLocation();
    const isPrivacy = location.pathname.includes('privacy');
    const title = isPrivacy ? "Privacy Policy" : "Terms of Service";

  return (
    <>
      <SEO title={title} />
      <section className="py-20 container mx-auto px-4 max-w-[1100px]">
        <h1 className="font-heading font-bold text-3xl mb-8">{title}</h1>
        <div className="prose prose-lg text-gray-600">
            <p className="mb-4">Last Updated: October 2025</p>
            <p className="mb-4">This is a standard template for the {title} of ParkNow.</p>
            
            <h3 className="text-xl font-bold text-dark mt-6 mb-2">1. Introduction</h3>
            <p className="mb-4">Welcome to ParkNow. We respect your privacy and are committed to protecting your personal data.</p>
            
            <h3 className="text-xl font-bold text-dark mt-6 mb-2">2. Data Collection</h3>
            <p className="mb-4">We collect information to provide better services to all our users.</p>
            
            <h3 className="text-xl font-bold text-dark mt-6 mb-2">3. Contact Us</h3>
            <p className="mb-4">If you have any questions about this policy, please contact us at info@parknow.pk.</p>
        </div>
      </section>
    </>
  );
};

export default Legal;