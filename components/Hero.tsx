import React, { useState } from 'react';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { DatePicker } from './ui/DatePicker';

export const Hero: React.FC = () => {
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [travelers, setTravelers] = useState<string>("1");

  const travelerOptions = [
    { value: "1", label: "1 Traveler" },
    { value: "2", label: "2 Travelers" },
    { value: "3", label: "3 Travelers" },
    { value: "4+", label: "4+ Travelers" },
  ];

  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2068&auto=format&fit=crop"
          alt="Tropical Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center pt-20">
        {/* Main Text */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg leading-tight">
            Discover. Explore. <span className="text-[#38BDF8]">Go!</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 font-medium max-w-2xl mx-auto drop-shadow-md">
            Find the best deals on hotels, tours, and packages for your next adventure.
            Experience the world like never before.
          </p>
        </div>

        {/* Search Card */}
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 transform translate-y-8 md:translate-y-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-end">
            
            {/* Destination */}
            <div className="md:col-span-4 space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0A66FF]" /> Where to go
              </label>
              <Input 
                placeholder="Maldives, Bali, Tokyo..." 
                className="h-12 bg-gray-50 border-transparent focus:bg-white transition-all" 
              />
            </div>

            {/* Dates */}
            <div className="md:col-span-3 space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0A66FF]" /> Check In - Out
              </label>
              <div className="flex gap-2">
                 <DatePicker 
                    date={checkIn} 
                    setDate={setCheckIn} 
                    placeholder="Check In" 
                    className="w-full"
                 />
                 <DatePicker 
                    date={checkOut} 
                    setDate={setCheckOut} 
                    placeholder="Check Out" 
                    minDate={checkIn}
                    className="w-full"
                 />
              </div>
            </div>

            {/* Travelers */}
            <div className="md:col-span-3 space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#0A66FF]" /> Travelers
              </label>
              <Select 
                options={travelerOptions} 
                value={travelers} 
                onValueChange={setTravelers} 
                placeholder="Select travelers"
                className="h-12"
              />
            </div>

            {/* Search Button */}
            <div className="md:col-span-2">
              <Button size="lg" className="w-full h-12 text-base shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};