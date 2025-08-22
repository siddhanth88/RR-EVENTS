import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ image, category, title, description, link }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="h-48 overflow-hidden">
        <img 
          src={image || "/api/placeholder/400/300"} 
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <div className="p-6">
        <span className="inline-block px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full mb-2">
          {category}
        </span>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
        <Link to={link} className="text-purple-600 hover:text-purple-800 font-medium inline-flex items-center">
          View Details
          <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

const FeaturedEventsSection = () => {
  const events = [
    {
      image: "/wedding-event.jpg",
      category: "Wedding",
      title: "Beachside Elegance",
      description: "A stunning oceanfront wedding featuring natural decor and a sunset ceremony, creating a magical atmosphere for 120 guests.",
      link: "/portfolio/beachside-elegance"
    },
    {
      image: "/corporate-event.jpg",
      category: "Corporate",
      title: "Tech Summit 2024",
      description: "A high-profile tech conference for 500 attendees with custom staging, interactive displays, and gourmet catering.",
      link: "/portfolio/tech-summit-2024"
    },
    {
      image: "/birthday-event.jpg",
      category: "Birthday",
      title: "Gatsby Garden Party",
      description: "A 1920s-themed milestone birthday celebration featuring vintage decor, live jazz, and custom cocktails for 80 guests.",
      link: "/portfolio/gatsby-garden-party"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-normal text-center text-gray-400 mb-4">Featured Events</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Explore some of our most memorable events and get inspired for your own celebration.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/portfolio"
            className="bg-white hover:bg-gray-50 text-purple-600 border border-purple-600 px-8 py-3 rounded-lg inline-block transition-colors text-lg"
          >
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEventsSection;