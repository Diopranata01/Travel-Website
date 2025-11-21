import React from 'react';
import { Clock, User, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';

const packages = [
  {
    id: '1',
    title: 'Magical Bali Tour',
    description: 'Experience the spiritual culture and breathtaking landscapes of Bali.',
    price: '$899',
    days: '7 Days',
    people: '2 Person',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Paris & Rome Adventure',
    description: 'A romantic journey through the heart of Europe\'s most iconic cities.',
    price: '$1,499',
    days: '10 Days',
    people: '2 Person',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Safari in Kenya',
    description: 'Witness the majestic wildlife of Africa in their natural habitat.',
    price: '$2,100',
    days: '6 Days',
    people: '4 Person',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop'
  }
];

export const TourPackages: React.FC = () => {
  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">Our Tour Packages</h2>
            <p className="text-[#6B7280] text-lg">
              Meticulously planned adventures for every type of traveler. Everything included, just pack your bags.
            </p>
          </div>
          <Button variant="outline" size="lg" className="hidden md:flex">View All Packages</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col h-full">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-[#0A66FF] shadow-sm">
                  {pkg.price}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0A66FF] transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-gray-500 mb-6 flex-grow">
                  {pkg.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
                  <div className="flex gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {pkg.days}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User className="w-4 h-4" />
                      {pkg.people}
                    </div>
                  </div>
                  <button className="p-2 rounded-full bg-gray-50 hover:bg-[#0A66FF] hover:text-white transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="w-full">View All Packages</Button>
        </div>
      </div>
    </section>
  );
};