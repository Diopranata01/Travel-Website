import React from 'react';
import { ArrowRight } from 'lucide-react';

const winterTrips = [
  {
    id: '1',
    destination: 'Swiss Alps',
    country: 'Switzerland',
    priceRange: 'From $800',
    image: 'https://images.unsplash.com/photo-1482784160316-6ebcc2079419?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    destination: 'Hokkaido',
    country: 'Japan',
    priceRange: 'From $650',
    image: 'https://images.unsplash.com/photo-1542931287-023b922fa89b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    destination: 'Reykjavik',
    country: 'Iceland',
    priceRange: 'From $1,200',
    image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    destination: 'Banff',
    country: 'Canada',
    priceRange: 'From $900',
    image: 'https://images.unsplash.com/photo-1609825488888-3a766db05542?q=80&w=800&auto=format&fit=crop'
  }
];

export const WinterSpecials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-[#0A66FF] font-bold tracking-wider uppercase text-sm mb-2 block">Seasonal Offers</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">Winter Special Trips</h2>
          <p className="text-[#6B7280] text-lg max-w-2xl">
            Embrace the chill with our curated winter destinations. From skiing in the Alps to watching the Northern Lights.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {winterTrips.map((trip) => (
            <div key={trip.id} className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-sm">
              <img
                src={trip.image}
                alt={trip.destination}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#0A66FF]/20 group-hover:bg-[#0A66FF]/10 transition-colors mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <p className="text-xs font-medium opacity-80 uppercase tracking-wider mb-1">{trip.country}</p>
                <h3 className="text-2xl font-bold mb-2">{trip.destination}</h3>
                <div className="flex items-center gap-2 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span className="font-semibold text-sm">{trip.priceRange}</span>
                    <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};