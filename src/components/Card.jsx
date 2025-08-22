import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ icon, title, description, buttonText, buttonLink }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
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

export default Card;