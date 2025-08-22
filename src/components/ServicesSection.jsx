import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Utensils, Palette, Music } from 'lucide-react';

const ServiceCard = ({ icon, title, description, buttonText, buttonLink }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="text-purple-500 mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      <Link 
        to={buttonLink}
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg inline-block transition-colors"
      >
        {buttonText}
      </Link>
    </div>
  );
};

const ServicesSection = () => {
  const services = [
    {
      icon: <Calendar size={24} />,
      title: 'Event Planning',
      description: 'Personalized planning for weddings, parties, and corporate events.',
      buttonText: 'Learn More',
      buttonLink: '/services/planning'
    },
    {
      icon: <Utensils size={24} />,
      title: 'Catering',
      description: 'Gourmet menus tailored to your taste and theme.',
      buttonText: 'View Menus',
      buttonLink: '/services/catering'
    },
    {
      icon: <Palette size={24} />,
      title: 'Decoration',
      description: 'Elegant decor to transform any venue into a dream setting.',
      buttonText: 'See Styles',
      buttonLink: '/services/decoration'
    },
    {
      icon: <Music size={24} />,
      title: 'Entertainment',
      description: 'Live music, DJs, and performers to elevate your event.',
      buttonText: 'Explore Acts',
      buttonLink: '/services/entertainment'
    }
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-normal text-center text-gray-400 mb-12">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-normal text-gray-400 mb-8">Ready to Plan Your Event?</h3>
          <Link 
            to="/contact"
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg inline-block transition-colors text-lg"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;