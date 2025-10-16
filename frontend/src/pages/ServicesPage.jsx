import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/mockData';
import { CheckCircle, ArrowRight } from 'lucide-react';

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive IT services and solutions designed to drive your business forward
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">{service.name}</h2>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.subServices.map((subService) => (
                      <a
                        key={subService.name}
                        href={subService.link}
                        className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group"
                      >
                        <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                        <span className="group-hover:underline">{subService.name}</span>
                        <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ))}
                  </div>
                  
                  <Link
                    to="/contact"
                    className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition-all hover:shadow-md"
                  >
                    Get Started
                  </Link>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <img
                    src={[
                      'https://images.unsplash.com/photo-1579403124614-197f69d8187b?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
                      'https://images.unsplash.com/photo-1605379399642-870262d3d051?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
                      'https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
                      'https://images.unsplash.com/photo-1631624215749-b10b3dd7bca7?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
                      'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?w=600',
                      'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?w=600',
                      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=srgb&fm=jpg&q=85&w=600',
                      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?crop=entropy&cs=srgb&fm=jpg&q=85&w=600'
                    ][index % 8]}
                    alt={service.name}
                    className="rounded-lg shadow-xl w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how our services can help you achieve your goals
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 transition-all hover:shadow-xl text-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;