
import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';
import { TwitterIcon, FacebookIcon, InstagramIcon, LinkedInIcon } from './IconComponents';

const Footer: React.FC = () => {
  const categories = Object.values(Category);
  
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-bold text-black">
              VOLTFORGE
            </h3>
            <p className="mt-4 text-gray-600 text-base">
              Your daily source for the latest in tech hardware, software, and gaming.
            </p>
          </div>
          
          {/* Categories Column */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Categories</h4>
            <ul className="mt-4 space-y-3">
              {categories.map(cat => (
                <li key={cat}>
                  <Link to={`/category/${cat}`} className="text-base text-gray-600 hover:text-black transition-colors duration-300">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Company</h4>
            <ul className="mt-4 space-y-3">
              <li><Link to="/about" className="text-base text-gray-600 hover:text-black transition-colors duration-300">About Us</Link></li>
              <li><Link to="/contact" className="text-base text-gray-600 hover:text-black transition-colors duration-300">Contact</Link></li>
              <li><Link to="/privacy-policy" className="text-base text-gray-600 hover:text-black transition-colors duration-300">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-base text-gray-600 hover:text-black transition-colors duration-300">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Stay Connected</h4>
            <p className="mt-4 text-base text-gray-600">Get the latest articles and news delivered to your inbox.</p>
            <form className="mt-4 flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input 
                id="email-address"
                type="email"
                autoComplete="email"
                required
                className="w-full px-4 py-2 text-base text-gray-900 placeholder-gray-500 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition"
                placeholder="Enter your email"
              />
              <button
                type="submit"
                className="w-full sm:w-auto flex-shrink-0 px-4 py-2 text-base font-semibold text-white bg-black rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-gray-500 order-2 sm:order-1 mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} VOLT FORGE. All rights reserved.
          </p>
          <div className="flex space-x-6 order-1 sm:order-2">
            <a href="#" className="text-gray-500 hover:text-black transition-colors duration-300">
              <span className="sr-only">Twitter</span>
              <TwitterIcon className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-500 hover:text-black transition-colors duration-300">
              <span className="sr-only">Facebook</span>
              <FacebookIcon className="h-6 w-6" />
            </a>
             <a href="#" className="text-gray-500 hover:text-black transition-colors duration-300">
              <span className="sr-only">Instagram</span>
              <InstagramIcon className="h-6 w-6" />
            </a>
             <a href="#" className="text-gray-500 hover:text-black transition-colors duration-300">
              <span className="sr-only">LinkedIn</span>
              <LinkedInIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;