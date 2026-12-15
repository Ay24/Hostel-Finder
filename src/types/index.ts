export type HostelVibe = 
  | 'Party & Nightlife'
  | 'Chill & Relaxed'
  | 'Digital Nomad & Coworking'
  | 'Eco & Nature'
  | 'Active & Adventure'
  | 'Boutique & Design'
  | 'Foodie';

export type RoomCategory = 'mixed_dorm' | 'female_dorm' | 'male_dorm' | 'private_ensuite' | 'private_shared';

export interface RoomBedOption {
  id: string;
  name: string;
  category: RoomCategory;
  capacity: number; // e.g., 4, 6, 8, 10
  pricePerNight: number;
  depositPercentage: number; // e.g. 15%
  availableBeds: number;
  features: string[]; // e.g. ["Privacy Curtains", "Personal Locker", "Bed Light & USB", "AC", "Ensuite Bathroom"]
  freeCancellationHours: number; // e.g. 24 or 48 hours
  includesBreakfast: boolean;
  linenIncluded: boolean;
}

export interface TravelerProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  nationality: string;
  flag: string;
  currentCity?: string;
  bio: string;
  languages: string[];
  travelStyle: string[];
  visitedCountriesCount: number;
  isHostelStaff?: boolean;
  stayDates?: {
    checkIn: string;
    checkOut: string;
    hostelId: string;
  };
}

export interface HostelEvent {
  id: string;
  title: string;
  time: string;
  day: string;
  category: 'Party' | 'Food' | 'Culture' | 'Wellness' | 'Tour' | 'Outdoors';
  description: string;
  isFree: boolean;
  attendeesCount: number;
  isAttending?: boolean;
}

export interface HostelRatingBreakdown {
  overall: number; // e.g. 9.4
  ratingCategory: 'Superb' | 'Fabulous' | 'Very Good' | 'Good';
  reviewCount: number;
  atmosphere: number;
  staff: number;
  cleanliness: number;
  location: number;
  facilities: number;
  valueForMoney: number;
  security: number;
}

export interface VerifiedReview {
  id: string;
  authorName: string;
  authorNationality: string;
  authorFlag: string;
  authorType: 'Solo Traveler' | 'Digital Nomad' | 'Group of Friends' | 'Couple';
  rating: number;
  date: string;
  roomStayed: string;
  comment: string;
  helpfulCount: number;
}

export interface HostelProperty {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string;
  distanceToCenterKm: number;
  nearestMetro: string;
  neighborhood: string;
  vibes: HostelVibe[];
  heroImage: string;
  images: string[];
  ratings: HostelRatingBreakdown;
  minPricePerNight: number;
  currency: string;
  description: string;
  socialHighlights: {
    travelersGoingCount: number;
    activeLinkupsCount: number;
    upcomingEventsCount: number;
  };
  amenities: string[];
  houseRules: {
    checkIn: string;
    checkOut: string;
    curfew: string;
    agePolicy: string;
  };
  rooms: RoomBedOption[];
  events: HostelEvent[];
  reviews: VerifiedReview[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Linkup {
  id: string;
  title: string;
  hostelId: string;
  hostelName: string;
  city: string;
  creator: TravelerProfile;
  category: 'Nightlife' | 'Food & Drinks' | 'Culture & Sightseeing' | 'Outdoors & Adventure' | 'Coworking & Coffee';
  date: string;
  time: string;
  locationName: string;
  description: string;
  attendees: TravelerProfile[];
  maxAttendees?: number;
  isJoined?: boolean;
}

export interface ChatMessage {
  id: string;
  channelId: string; // 'hostel-1' | 'city-barcelona' | 'dm-traveler-2'
  sender: TravelerProfile;
  content: string;
  timestamp: string;
  isOwn?: boolean;
}

export interface BookingReservation {
  id: string;
  hostel: HostelProperty;
  room: RoomBedOption;
  checkIn: string;
  checkOut: string;
  nightsCount: number;
  guestsCount: number;
  totalPrice: number;
  depositPaid: number;
  payOnArrival: number;
  bookedAt: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  bookingReference: string;
}

export interface FilterState {
  destination: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  selectedVibes: HostelVibe[];
  selectedRoomCategories: RoomCategory[];
  maxPrice: number;
  minRating: number;
  sortBy: 'recommended' | 'rating' | 'price_low' | 'social_buzz' | 'distance';
  onlyFreeCancellation: boolean;
  onlyBreakfastIncluded: boolean;
  onlyCurtainBeds: boolean;
}
