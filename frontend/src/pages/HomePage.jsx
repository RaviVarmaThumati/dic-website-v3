import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { companyStats, clientLogos, services, heroIndustries, healthcareIndustries, financeIndustries } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

const HomePage = () => {
  const [activeService, setActiveService] = useState(services[0]);
  const [currentLogoSlide, setCurrentLogoSlide] = useState(0);

  const nextLogoSlide = () => {
    setCurrentLogoSlide((prev) => (prev + 1) % Math.ceil(clientLogos.length / 3));
  };

  const prevLogoSlide = () => {
    setCurrentLogoSlide((prev) => (prev - 1 + Math.ceil(clientLogos.length / 3)) % Math.ceil(clientLogos.length / 3));
  };

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-6 h-6" /> : null;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 overflow-hidden">
        <div className="absolute inset-0">
          <svg className="absolute bottom-0 w-full h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0C240 40 480 60 720 60C960 60 1200 40 1440 0V120H0V0Z" fill="white" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Software Consulting and Development
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Delivering project success no matter what:
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {heroIndustries.map((industry) => (
                  <button
                    key={industry.name}
                    className={`px-6 py-3 rounded font-semibold transition-all hover:shadow-md ${
                      industry.active
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {industry.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1579403124614-197f69d8187b?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
                alt="Healthcare Application"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Our Offering Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-lg p-8">
            <h2 className="text-4xl font-bold text-blue-900 mb-8">Explore Our Offering</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Services Sidebar */}
              <div className="lg:col-span-1 space-y-2">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(service)}
                    className={`w-full text-left px-6 py-4 rounded transition-all ${
                      activeService.id === service.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-blue-100 text-gray-800 hover:bg-blue-200'
                    }`}
                  >
                    {service.name}
                  </button>
                ))}
              </div>

              {/* Service Details */}
              <div className="lg:col-span-3 bg-white rounded-lg p-8 shadow-lg">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{activeService.name}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">{activeService.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeService.subServices.map((subService) => (
                    <a
                      key={subService.name}
                      href={subService.link}
                      className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group"
                    >
                      <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                      <span className="group-hover:underline">{subService.name}</span>
                    </a>
                  ))}
                </div>
                
                <Link
                  to="/services"
                  className="inline-flex items-center mt-6 text-blue-600 hover:text-blue-800 font-semibold group"
                >
                  Check details
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-lg p-8 mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-12 text-center">Key Facts About ScienceSoft</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-700 text-lg">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-12">
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Since 1989. For millions of users. We are responsible for delivering top-quality, secure, and adaptable digital solutions that satisfy the needs of today and unlock the opportunities of tomorrow.
            </p>
          </div>

          {/* Client Logos */}
          <div className="relative">
            <div className="flex items-center justify-center">
              <button
                onClick={prevLogoSlide}
                className="absolute left-0 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              
              <div className="flex items-center justify-center space-x-12 px-16">
                {clientLogos.slice(currentLogoSlide * 3, (currentLogoSlide + 1) * 3).map((logo) => (
                  <div key={logo.name} className="grayscale hover:grayscale-0 transition-all">
                    <img src={logo.image} alt={logo.name} className="h-16 object-contain" />
                  </div>
                ))}
              </div>
              
              <button
                onClick={nextLogoSlide}
                className="absolute right-0 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Healthcare */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Healthcare</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {healthcareIndustries.map((industry) => (
                <a
                  key={industry.name}
                  href={industry.link}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition-all group"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                    {getIcon(industry.icon)}
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{industry.name}</h3>
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* Finance */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Finance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {financeIndustries.map((industry) => (
                <a
                  key={industry.name}
                  href={industry.link}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition-all group"
                >
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                    {getIcon(industry.icon)}
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{industry.name}</h3>
                  <ArrowRight className="w-5 h-5 text-blue-600 mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Get In Touch</h2>
            <p className="text-gray-600 mb-8 text-center">Tell us about your project and we'll be glad to help</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Company"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="email"
                  placeholder="Work email"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="tel"
                  placeholder="+1  000-000-0000"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded hover:bg-yellow-500 transition-all hover:shadow-md"
              >
                Send
              </button>
            </form>
          </div>
          
          <div className="mt-8 text-center space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Get unique insights</h3>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Join our team</h3>
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Upload your CV</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;