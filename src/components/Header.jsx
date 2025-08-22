import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Calendar, Briefcase, Users, Mail, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-md transition-all">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold text-gradient bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent tracking-tight hover:scale-105 transition-transform">
          RR Events
        </Link>

        {/* Nav Items */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {[
            { path: '/', icon: Home, label: 'Home' },
            { path: '/services', icon: Calendar, label: 'Services' },
            { path: '/portfolio', icon: Briefcase, label: 'Portfolio' },
            { path: '/about', icon: Users, label: 'About Us' },
            { path: '/contact', icon: Mail, label: 'Contact' },
          ].map(({ path, icon: Icon, label }) => (
            <Link
              key={label}
              to={path}
              className="group flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors relative"
            >
              <Icon size={18} />
              <span className="relative z-10">{label}</span>
              <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-purple-600 transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* CTA + Avatar */}
        <div className="flex items-center gap-4">
          <Link
            to="/book"
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition duration-300"
          >
            Book Now
          </Link>

          <button
            aria-label="User Profile"
            className="w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <User size={18} className="text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
