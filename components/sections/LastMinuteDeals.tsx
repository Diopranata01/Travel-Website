import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Badge } from '../ui/Badge';

const deals = [
  {
    id: '1',
    title: 'Grand Hotel & Spa',
    location: 'Maldives',
    price: '$1,200',
    originalPrice: '$1,500',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800&auto=format&fit=crop',
    badge: '20% OFF',
    badgeColor: 'yellow',
    rating: 4.9
  },
  {
    id: '2',
    title: 'Swiss Alps Lodge',
    location: 'Switzerland',
    price: '$950',
    originalPrice: '$1,100',
    image: 'https://images.unsplash.com/photo-1585543805890-6051f7829f98?q=80&w=800&auto=format&fit=crop',
    badge: 'Popular',
    badgeColor: 'sky',
    rating: 4.8
  },
  {
    id: '3',
    title: 'Kyoto Garden Ryokan',
    location: 'Japan',
    price: '$800',
    originalPrice: '$950',
    image: 'https://images.unsplash.com/photo-1624254352702-e04f36964ce2?q=80&w=800&auto=format&fit=crop',
    badge: 'Top Rated',
    badgeColor: 'yellow',
    rating: 4.9
  },
  {
    id: '4',
    title: 'Santorini Blue Suites',
    location: 'Greece',
    price: '$1,400',
    originalPrice: '$1,800',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop',
    badge: '15% OFF',
    badgeColor: 'sky',
    rating: 4.7
  }
];

export const LastMinuteDeals: React.FC = () => {
  return (
    <section className="py-20 bg-[#F3F4F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E] mb-4">Last Minute Deals</h2>
          <p className="text-[#6B7280] text-lg max-w-2xl mx-auto">
            Spontaneous getaway? Grab these incredible offers before they're gone. Book with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((deal) => (
            <div 
              key={deal.id} 
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant={deal.badgeColor as any}>{deal.badge}</Badge>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-yellow-500 text-xs font-bold">
                    <Star className="w-3 h-3 fill-current mr-1" />
                    {deal.rating}
                  </div>
                  <span className="text-xs text-gray-400 line-through">{deal.originalPrice}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{deal.title}</h3>
                
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-[#0A66FF]" />
                  {deal.location}
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">Per Person</span>
                  <span className="text-xl font-bold text-[#0A66FF]">{deal.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};