import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-white via-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-semibold text-gray-800 leading-tight tracking-tight mb-6 animate-fade-in-up">
            <span className="text-purple-600">Unforgettable Events,</span> <br />
            Crafted With Elegance
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 animate-fade-in-up delay-100">
            We transform your vision into extraordinary experiences that leave lasting impressions.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-200">
            <Link
              to="/services"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full shadow-lg transition duration-300 ease-in-out text-lg font-medium"
            >
              Our Services
            </Link>
            <Link
              to="/portfolio"
              className="bg-white hover:bg-gray-100 text-purple-600 border border-purple-600 px-8 py-3 rounded-full transition duration-300 ease-in-out text-lg font-medium"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Right-Side Image */}
      <div className="absolute top-0 right-0 w-2/3 md:w-1/2 h-full hidden md:block pointer-events-none z-0">
        <div
          className="w-full h-full bg-no-repeat bg-contain bg-right opacity-90"
          style={{ backgroundImage: "url('/hero-decor.png')" }}
        />
      </div>

      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-transparent to-white opacity-30 pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
