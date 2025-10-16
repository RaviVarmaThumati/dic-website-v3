import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Facebook, Youtube, MapPin, Mail, Phone } from 'lucide-react';
import { footerLinks } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
                <div className="relative">
                  <div className="w-6 h-6 border-2 border-white rounded-sm transform rotate-12"></div>
                  <div className="w-6 h-6 border-2 border-white rounded-sm absolute top-0 left-0 transform -rotate-12"></div>
                </div>
              </div>
              <span className="text-xl font-bold">ScienceSoft</span>
            </Link>
            
            <div className="flex space-x-4 mb-6">
              <a href="#" className="w-10 h-10 bg-slate-700 rounded flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-700 rounded flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-700 rounded flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-700 rounded flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.link} className="text-gray-300 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-300">{footerLinks.contact.address}</p>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 flex-shrink-0" />
                <a href={`mailto:${footerLinks.contact.email}`} className="text-gray-300 hover:text-white transition-colors">
                  {footerLinks.contact.email}
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 flex-shrink-0" />
                <div className="flex flex-col">
                  {footerLinks.contact.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="text-gray-300 hover:text-white transition-colors">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <button className="mt-6 px-6 py-2 border-2 border-white rounded hover:bg-white hover:text-slate-800 transition-all">
              Request a call
            </button>
          </div>
        </div>

        {/* Awards Section */}
        <div className="border-t border-slate-700 pt-8 mb-8">
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-slate-700 px-6 py-3 rounded">
              <p className="text-sm font-semibold">THE AMERICAS' FASTEST GROWING</p>
              <p className="text-sm">COMPANIES 2025</p>
              <p className="text-xs text-gray-400">4 YEAR CHAMPION</p>
            </div>
            <div className="bg-slate-700 px-6 py-3 rounded">
              <p className="text-sm font-semibold">AMERICA'S MOST RELIABLE</p>
              <p className="text-sm">COMPANIES 2025</p>
            </div>
            <div className="bg-slate-700 px-6 py-3 rounded">
              <p className="text-sm font-semibold">BBB ACCREDITED</p>
              <p className="text-sm">BUSINESS</p>
            </div>
            <div className="bg-slate-700 px-6 py-3 rounded">
              <p className="text-lg font-bold">⭐ 4.8/5</p>
              <p className="text-xs text-gray-400">39 reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© 2025 ScienceSoft USA Corporation. All rights reserved.</p>
            <div className="flex items-center mt-2 md:mt-0">
              <span className="bg-slate-700 px-3 py-1 rounded text-xs">DMCA PROTECTED</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;