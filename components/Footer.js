'use client'
import React from 'react'

const Footer = () => {
    return (
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-blue-400">About CampusMart</h3>
              <p className="text-gray-400">
                CampusMart is a student-focused marketplace designed to simplify buying, selling, and exchanging
                goods and services within the campus community. Join us to make campus life smarter!
              </p>
            </div>
  
            {/* Quick Links Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-blue-400">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/" className="text-gray-400 hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-gray-400 hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-gray-400 hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="text-gray-400 hover:text-white">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Contact Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-blue-400">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <span className="font-bold text-white">Email:</span> support@campussmart.com
                </li>
                <li>
                  <span className="font-bold text-white">Phone:</span> +1 123-456-7890
                </li>
                <li>
                  <span className="font-bold text-white">Address:</span> 123 Campus Street, College Town
                </li>
              </ul>
            </div>
          </div>
  
          {/* Divider */}
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 CampusSmart. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  