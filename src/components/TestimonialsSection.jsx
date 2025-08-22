import React from 'react';
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Emily Johnson",
      role: "Bride",
      content: "Eventique turned our wedding day into an absolute dream. Their attention to detail and personal touches made everything perfect!",
      rating: 5,
      image: "/testimonial1.jpg"
    },
    {
      name: "David Chen",
      role: "Corporate Event Manager",
      content: "Working with Eventique for our annual gala was the best decision. Professional, creative, and incredibly responsive to our needs.",
      rating: 5,
      image: "/testimonial2.jpg"
    },
    {
      name: "Sophia Rodriguez",
      role: "Birthday Celebrant",
      content: "My 30th birthday party was everything I wanted and more. The Eventique team brought my vision to life spectacularly!",
      rating: 5,
      image: "/testimonial3.jpg"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-normal text-center text-gray-400 mb-4">Client Testimonials</h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Hear what our clients have to say about their experience working with us.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 mr-4">
                    <img 
                      src={testimonial.image || "/api/placeholder/48/48"} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;