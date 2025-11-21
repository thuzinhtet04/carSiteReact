
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
             <h3 className="text-xl font-bold text-white">TrueAuto</h3>
             <p className="text-gray-400 text-sm">
               The transparent, efficient way to buy and sell cars online. We bring clarity to the car market.
             </p>
             <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white"><Facebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Twitter size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white"><Linkedin size={20} /></a>
             </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/new" className="hover:text-white">New Cars</Link></li>
              <li><Link to="/shop?status=Used" className="hover:text-white">Used Cars</Link></li>
              <li><Link to="/shop" className="hover:text-white">Search All</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Sell</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/sell" className="hover:text-white">Get an Offer</Link></li>
              <li><Link to="/sell" className="hover:text-white">Trade-In Value</Link></li>
            </ul>
          </div>

          <div>
             <h4 className="font-semibold text-lg mb-4">Company</h4>
             <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
                <li><Link to="/login" className="hover:text-white flex items-center"><Lock size={12} className="mr-1" /> Admin Access</Link></li>
             </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} TrueAuto. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
