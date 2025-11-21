export interface Destination {
  id: string;
  name: string;
  image: string;
  rating?: number;
}

export interface Deal {
  id: string;
  title: string;
  location: string;
  price: string;
  originalPrice?: string;
  image: string;
  badge?: string;
  badgeColor?: 'yellow' | 'blue';
  rating: number;
  reviews: number;
}

export interface Package {
  id: string;
  title: string;
  price: string;
  image: string;
  duration: string;
  type: string;
}

export interface WinterTrip {
  id: string;
  destination: string;
  priceRange: string;
  image: string;
}