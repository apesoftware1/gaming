export interface GamingStation {
  id: string;
  name: string;
  category: 'pc' | 'ps5' | 'vip' | 'stream';
  gpu: string;
  cpu: string;
  ram: string;
  monitor: string;
  peripherals: string;
  status: 'available' | 'occupied' | 'reserved';
  image: string;
  hourlyRate: string;
  popularGames: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  isPopular?: boolean;
  badge?: string;
}

export interface Tournament {
  id: string;
  title: string;
  game: string;
  prizePool: string;
  date: string;
  time: string;
  entryFee: string;
  slotsLeft: number;
  totalSlots: number;
  format: string;
  image: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'gaming' | 'cafe' | 'events' | 'tournaments';
  image: string;
  caption: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'drinks' | 'food' | 'coffee' | 'combos';
  price: string;
  description: string;
  image: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: number;
  comment: string;
  favoriteGame: string;
  rank: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface LeaderboardEntry {
  rank: number;
  gamerTag: string;
  teamOrClan?: string;
  game: string;
  wins: number;
  losses: number;
  points: number;
  earnings: string;
  rankBadge: string;
  avatar: string;
  isMvp?: boolean;
}

export interface TournamentMatch {
  id: string;
  round: string; // e.g. "Quarterfinals", "Semifinals", "Grand Finals"
  team1: { name: string; score: number; logo?: string; seed?: number };
  team2: { name: string; score: number; logo?: string; seed?: number };
  status: 'live' | 'completed' | 'upcoming';
  time: string;
  station: string;
  winner?: string;
}

export interface PrizeDistribution {
  place: string;
  percentage: string;
  cashValue: string;
  perks: string[];
  icon: string;
}
