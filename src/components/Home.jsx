import React from 'react';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FeaturedEventsSection from '../components/FeaturedEventsSection';

const Home = () => {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <FeaturedEventsSection />
      <TestimonialsSection />
    </main>
  );
};

export default Home;