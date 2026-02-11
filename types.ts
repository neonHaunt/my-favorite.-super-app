
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export interface VenueEvent {
  id: string;
  title: string;
  venue: string;
  distance: string;
  pricePerSeat: number;
  type: 'movie' | 'concert';
  deepLink?: string;
}

export interface CommerceItem {
  id: string;
  name: string;
  platform: 'Swiggy' | 'Zomato' | 'Zepto' | 'Big Basket' | 'eBay';
  price: number;
  originalPrice?: number;
  deliveryTime?: string;
  imageUrl?: string;
  type: 'food' | 'grocery' | 'product';
  status?: 'bidding' | 'purchased' | 'shipping';
  deepLink: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  platform: string;
  category: string;
}

export interface MediaEmbed {
  type: 'youtube' | 'apple-music';
  url: string;
  title?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  type?: 'recommendation' | 'ticket' | 'recipe' | 'news' | 'event_list' | 'unified_search' | 'commerce_list' | 'billing_dashboard' | 'question';
  metadata?: {
    events?: VenueEvent[];
    items?: CommerceItem[];
    embeds?: MediaEmbed[];
    transactions?: Transaction[];
    questionType?: 'boolean' | 'multiple-choice';
    options?: string[];
    deepLinks?: { label: string; url: string; icon?: string }[];
    // To support grounding URLs from Google Search
    groundingMetadata?: any;
  };
  suggestedActions?: string[];
}

export enum AppState {
  SPLASH = 'SPLASH',
  AUTH = 'AUTH',
  MAIN = 'MAIN'
}
