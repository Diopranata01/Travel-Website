import React from 'react';
import { ArrowRight } from 'lucide-react';

const destinations = [
  {
    id: '1',
    name: 'Singapore',
    image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=800&auto=format&fit=crop',
    count: '45 Packages'
  },
  {
    id: '2',
    name: 'Australia',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=800&auto=format&fit=crop',
    count: '32 Packages'
  },
  {
    id: '3',
    name: 'Thailand',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop',
    count: '67 Packages'
  }
];

export const PopularLocations: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">Explore Popular Locations</h2>
            <p className="text-[#6B7280] text-lg max-w-2xl">
              Discover the most sought-after destinations selected by our travel experts for your perfect getaway.
            </p>
          </div>
          <a href="#" className="text-[#0A66FF] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View all destinations <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div 
              key={dest.id} 
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                <p className="text-gray-300 font-medium">{dest.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};