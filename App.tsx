import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PopularLocations } from './components/sections/PopularLocations';
import { LastMinuteDeals } from './components/sections/LastMinuteDeals';
import { WinterSpecials } from './components/sections/WinterSpecials';
import { TourPackages } from './components/sections/TourPackages';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <PopularLocations />
        <LastMinuteDeals />
        <WinterSpecials />
        <TourPackages />
      </main>
      <Footer />
    </div>
  );
}

export default App;