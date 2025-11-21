import React from 'react';
import { Plane, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
                <div className="bg-[#0A66FF] p-1.5 rounded-lg">
                    <Plane className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-[#1E1E1E]">TravelGo</span>
            </div>
            <p className="text-gray-500 mb-6">
              Making the world accessible one trip at a time. Discover new cultures and create unforgettable memories.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0A66FF] hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Blog', 'Pricing'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-[#0A66FF] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Destinations</h4>
            <ul className="space-y-4">
              {['Maldives', 'Los Angelas', 'Las Vegas', 'Toronto'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-[#0A66FF] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Newsletter</h4>
            <p className="text-gray-500 mb-4">Subscribe to get the latest updates and offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:border-[#0A66FF]"
              />
              <button className="h-10 px-4 bg-[#0A66FF] text-white rounded-lg font-medium hover:bg-[#0A66FF]/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2024 TravelGo. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};