import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    { name: 'About', path: '/about', hasDropdown: true },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'Industries', path: '#', hasDropdown: true },
    { name: 'Solutions', path: '#', hasDropdown: true },
    { name: 'Technologies', path: '#', hasDropdown: true },
    { name: 'Portfolio', path: '#', hasDropdown: false },
    { name: 'Pricing', path: '#', hasDropdown: false }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                ScienceSoft Healthcare
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                ScienceSoft Finance
              </a>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                Careers
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                For journalists
              </a>
              <a href="mailto:contact@scnsoft.com" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                <Mail className="w-4 h-4 mr-1" />
                contact@scnsoft.com
              </a>
              <a href="tel:+12143066837" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4 mr-1" />
                +1 214 306 68 37
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
                <div className="relative">
                  <div className="w-6 h-6 border-2 border-white rounded-sm transform rotate-12"></div>
                  <div className="w-6 h-6 border-2 border-white rounded-sm absolute top-0 left-0 transform -rotate-12"></div>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">ScienceSoft</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.path}
                    className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-medium"
                  >
                    {item.name}
                    {item.hasDropdown && <ChevronDown className="w-4 h-4 ml-1" />}
                  </Link>
                </div>
              ))}
              <Link
                to="/contact"
                className="px-6 py-2 bg-yellow-400 text-gray-900 font-semibold rounded hover:bg-yellow-500 transition-all hover:shadow-md"
              >
                Contact us
              </Link>
              <button className="text-gray-600 hover:text-blue-600 transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block py-2 px-4 bg-yellow-400 text-gray-900 font-semibold rounded text-center hover:bg-yellow-500 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;