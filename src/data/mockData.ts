import { HostelProperty, TravelerProfile, Linkup, ChatMessage, BookingReservation } from '../types';

export const CURRENT_USER: TravelerProfile = {
  id: 'user-me',
  name: 'Alex Rivera',
  age: 26,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  nationality: 'Canada',
  flag: '🇨🇦',
  currentCity: 'Barcelona',
  bio: 'Freelance UX designer backpacking through Southern Europe & Japan. Passionate about street photography, third-wave espresso, and rooftop sunset beers! 📸☕🍻',
  languages: ['English', 'Spanish', 'French'],
  travelStyle: ['Solo Backpacker', 'Digital Nomad', 'Foodie & Coffee', 'Night Owl'],
  visitedCountriesCount: 22,
};

export const POPULAR_DESTINATIONS = [
  { name: 'Barcelona', country: 'Spain', flag: '🇪🇸', hostelsCount: 142, travelersCount: 2840, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tokyo', country: 'Japan', flag: '🇯🇵', hostelsCount: 118, travelersCount: 1950, image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80' },
  { name: 'Lisbon', country: 'Portugal', flag: '🇵🇹', hostelsCount: 96, travelersCount: 2130, image: 'https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=800&q=80' },
  { name: 'Amsterdam', country: 'Netherlands', flag: '🇳🇱', hostelsCount: 78, travelersCount: 1720, image: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80' },
  { name: 'Bali', country: 'Indonesia', flag: '🇮🇩', hostelsCount: 135, travelersCount: 3200, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
  { name: 'Budapest', country: 'Hungary', flag: '🇭🇺', hostelsCount: 84, travelersCount: 1650, image: 'https://images.unsplash.com/photo-1549877452-9c387954fbc2?auto=format&fit=crop&w=800&q=80' },
];

export const MOCK_TRAVELERS: TravelerProfile[] = [
  {
    id: 'trav-1',
    name: 'Elena Rostova',
    age: 24,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    nationality: 'Germany',
    flag: '🇩🇪',
    currentCity: 'Barcelona',
    bio: 'Architecture student on sabbatical. Looking for museum buddies and tapas crawl partners!',
    languages: ['German', 'English', 'Italian'],
    travelStyle: ['Culture Explorer', 'Architecture', 'Vegetarian'],
    visitedCountriesCount: 18,
    stayDates: { checkIn: '2026-11-06', checkOut: '2026-11-10', hostelId: 'hostel-bcn-1' }
  },
  {
    id: 'trav-2',
    name: 'Liam Murphy',
    age: 27,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    nationality: 'Ireland',
    flag: '🇮🇪',
    currentCity: 'Barcelona',
    bio: 'Remote software dev. Work during morning, explore rooftop bars and skateparks by afternoon.',
    languages: ['English', 'Basic Spanish'],
    travelStyle: ['Digital Nomad', 'Skate & Surf', 'Craft Beer'],
    visitedCountriesCount: 29,
    stayDates: { checkIn: '2026-11-05', checkOut: '2026-11-12', hostelId: 'hostel-bcn-1' }
  },
  {
    id: 'trav-3',
    name: 'Sofia Valenti',
    age: 23,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    nationality: 'Italy',
    flag: '🇮🇹',
    currentCity: 'Barcelona',
    bio: 'First time solo traveling! A bit nervous but super excited to make lifelong friends here.',
    languages: ['Italian', 'English', 'French'],
    travelStyle: ['Solo Backpacker', 'Food & Wine', 'Social Butterfly'],
    visitedCountriesCount: 11,
    stayDates: { checkIn: '2026-11-07', checkOut: '2026-11-11', hostelId: 'hostel-bcn-1' }
  },
  {
    id: 'trav-4',
    name: 'Kenji Takahashi',
    age: 25,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    nationality: 'Japan',
    flag: '🇯🇵',
    currentCity: 'Barcelona',
    bio: 'Graphic artist & barista. Learning European cooking and making sketches in every plaza.',
    languages: ['Japanese', 'English'],
    travelStyle: ['Art & Design', 'Foodie', 'Chill Explorer'],
    visitedCountriesCount: 14,
    stayDates: { checkIn: '2026-11-06', checkOut: '2026-11-09', hostelId: 'hostel-bcn-2' }
  },
  {
    id: 'trav-5',
    name: 'Chloe Bennett',
    age: 28,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
    nationality: 'Australia',
    flag: '🇦🇺',
    currentCity: 'Lisbon',
    bio: 'Aussie taking a European summer trip. Always down for sunset viewpoints or surfing beaches!',
    languages: ['English'],
    travelStyle: ['Beach & Surf', 'Sunset Chaser', 'Party Lover'],
    visitedCountriesCount: 34,
    stayDates: { checkIn: '2026-11-08', checkOut: '2026-11-14', hostelId: 'hostel-lis-1' }
  },
  {
    id: 'trav-6',
    name: 'Mateo Morales',
    age: 26,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    nationality: 'Mexico',
    flag: '🇲🇽',
    currentCity: 'Tokyo',
    bio: 'Audio producer traveling to collect field recordings. Love ramen, vintage vinyl, and karaoke!',
    languages: ['Spanish', 'English'],
    travelStyle: ['Music & Vinyl', 'Night Markets', 'Solo Traveler'],
    visitedCountriesCount: 20,
    stayDates: { checkIn: '2026-11-07', checkOut: '2026-11-15', hostelId: 'hostel-tyo-1' }
  }
];

export const MOCK_HOSTELS: HostelProperty[] = [
  {
    id: 'hostel-bcn-1',
    name: 'Casa Gracia Social & Cultural Hub',
    city: 'Barcelona',
    country: 'Spain',
    address: 'Passeig de Gràcia, 116, Gràcia, 08008 Barcelona',
    distanceToCenterKm: 1.1,
    nearestMetro: 'Diagonal (L3/L5) - 150m',
    neighborhood: 'Gràcia & Eixample',
    vibes: ['Party & Nightlife', 'Chill & Relaxed', 'Boutique & Design'],
    heroImage: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    ratings: {
      overall: 9.6,
      ratingCategory: 'Superb',
      reviewCount: 3412,
      atmosphere: 9.8,
      staff: 9.7,
      cleanliness: 9.5,
      location: 9.7,
      facilities: 9.4,
      valueForMoney: 9.6,
      security: 9.8,
    },
    minPricePerNight: 28,
    currency: '€',
    description: 'Voted Barcelona\'s #1 Most Sociable Hostel. Perched at the top of iconic Passeig de Gràcia, Casa Gracia blends bohemian art deco interiors with an electric rooftop terrace bar, communal family dinners, and daily free walking tours. Perfect for solo travelers who want deep connection and vibrant Catalan culture.',
    socialHighlights: {
      travelersGoingCount: 38,
      activeLinkupsCount: 6,
      upcomingEventsCount: 4,
    },
    amenities: [
      'Panoramic Rooftop Bar',
      'Privacy Pod Curtains',
      'Free High-Speed Wi-Fi (350 Mbps)',
      'Communal Chef Kitchen',
      'Free Luggage Storage',
      '24/7 Multilingual Reception',
      'Air Conditioning & Heating',
      'Personal Keycard Lockers',
      'Bed Reading Lamp & USB-C'
    ],
    houseRules: {
      checkIn: '15:00 - 23:59',
      checkOut: '11:00',
      curfew: 'No curfew (24h electronic keycard)',
      agePolicy: '18+ only'
    },
    rooms: [
      {
        id: 'rm-101',
        name: 'Deluxe 6-Bed Mixed Dorm (Pod Beds)',
        category: 'mixed_dorm',
        capacity: 6,
        pricePerNight: 28,
        depositPercentage: 15,
        availableBeds: 3,
        features: ['Soundproof privacy blackout curtains', 'USB-C + Power socket', 'Personal steel locker', 'Ensuite Rain Shower', 'Orthopedic mattress'],
        freeCancellationHours: 24,
        includesBreakfast: false,
        linenIncluded: true
      },
      {
        id: 'rm-102',
        name: 'Female Sanctuary 4-Bed Dorm',
        category: 'female_dorm',
        capacity: 4,
        pricePerNight: 34,
        depositPercentage: 15,
        availableBeds: 2,
        features: ['Women-only secure wing', 'Full-length LED mirror & Dyson hair dryers', 'Privacy curtain & locker', 'Complimentary welcome mocktail'],
        freeCancellationHours: 24,
        includesBreakfast: true,
        linenIncluded: true
      },
      {
        id: 'rm-103',
        name: 'Private Deluxe Double Room (Ensuite)',
        category: 'private_ensuite',
        capacity: 2,
        pricePerNight: 94,
        depositPercentage: 15,
        availableBeds: 1,
        features: ['Queen size bed', 'Private balcony overlooking Gràcia', 'Ensuite marble bathroom', 'Smart TV with Netflix', 'Espresso machine'],
        freeCancellationHours: 48,
        includesBreakfast: true,
        linenIncluded: true
      }
    ],
    events: [
      {
        id: 'ev-1',
        title: 'Sunset Sangria & Rooftop Acoustic Live',
        time: '19:30 - 21:30',
        day: 'Tonight',
        category: 'Party',
        description: 'Complimentary homemade sangria on the rooftop terrace with local indie guitarist and fellow backpackers.',
        isFree: true,
        attendeesCount: 26,
        isAttending: true
      },
      {
        id: 'ev-2',
        title: 'Secret Gothic Quarter & Tapas Crawl',
        time: '21:45 - 00:30',
        day: 'Tonight',
        category: 'Food',
        description: 'Guided night walk through hidden alleyways stopping at 3 authentic Catalan bodega bars. 1 free shot at each bar!',
        isFree: false,
        attendeesCount: 19
      },
      {
        id: 'ev-3',
        title: 'Morning Yoga & Rooftop Espresso',
        time: '09:00 - 10:00',
        day: 'Tomorrow',
        category: 'Wellness',
        description: 'Energizing vinyasa yoga flow for all levels overlooking the skyline, followed by freshly roasted espresso.',
        isFree: true,
        attendeesCount: 14
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        authorName: 'Hannah Krause',
        authorNationality: 'Germany',
        authorFlag: '🇩🇪',
        authorType: 'Solo Traveler',
        rating: 10.0,
        date: '2 days ago',
        roomStayed: 'Female Sanctuary 4-Bed Dorm',
        comment: 'As a solo female traveler, this is the gold standard! The pod beds with magnetic blackout curtains give you 100% privacy when sleeping, yet the rooftop social events made it so easy to make friends on night one. Staff are legends!',
        helpfulCount: 42
      },
      {
        id: 'rev-2',
        authorName: 'Marcus Thorne',
        authorNationality: 'UK',
        authorFlag: '🇬🇧',
        authorType: 'Digital Nomad',
        rating: 9.4,
        date: '1 week ago',
        roomStayed: 'Deluxe 6-Bed Mixed Dorm',
        comment: 'Wifi clocked at 340 Mbps in the common area and courtyard. Super comfortable desks for working during the day, and then the whole place comes alive at 7pm for family dinner. Will definitely return.',
        helpfulCount: 28
      }
    ],
    coordinates: { lat: 41.3972, lng: 2.1585 }
  },
  {
    id: 'hostel-bcn-2',
    name: 'Yeah Barcelona Urban Hostel',
    city: 'Barcelona',
    country: 'Spain',
    address: 'Carrer de Girona, 176, Eixample, 08037 Barcelona',
    distanceToCenterKm: 1.4,
    nearestMetro: 'Verdaguer (L4/L5) - 180m',
    neighborhood: 'Eixample Right',
    vibes: ['Party & Nightlife', 'Active & Adventure'],
    heroImage: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4570?auto=format&fit=crop&w=1000&q=80'
    ],
    ratings: {
      overall: 9.7,
      ratingCategory: 'Superb',
      reviewCount: 4890,
      atmosphere: 9.9,
      staff: 9.8,
      cleanliness: 9.6,
      location: 9.5,
      facilities: 9.6,
      valueForMoney: 9.7,
      security: 9.8,
    },
    minPricePerNight: 31,
    currency: '€',
    description: 'Renowned for having the highest atmosphere score in Europe! Famous for its legendary €10 3-course communal dinners prepared fresh every night by their in-house chef, followed by pub crawls to Barcelona\'s best beach clubs.',
    socialHighlights: {
      travelersGoingCount: 52,
      activeLinkupsCount: 8,
      upcomingEventsCount: 5,
    },
    amenities: [
      'In-House Bar & Restaurant',
      'Custom Bunk Pods with Lockers',
      'Daily 3-Course Family Dinner (€10)',
      'Free Sagrada Família Walking Tour',
      'Free High-Speed Wi-Fi',
      'Swimming Pool Access Partner',
      'Air Conditioning'
    ],
    houseRules: {
      checkIn: '14:00 - 00:00',
      checkOut: '11:00',
      curfew: 'No curfew',
      agePolicy: '18 - 45 years'
    },
    rooms: [
      {
        id: 'rm-201',
        name: 'Standard 8-Bed Mixed Dorm',
        category: 'mixed_dorm',
        capacity: 8,
        pricePerNight: 31,
        depositPercentage: 15,
        availableBeds: 5,
        features: ['Custom wooden pod with reading light', 'Individual lockable drawer', 'Shared ensuite bathroom with shower cabin'],
        freeCancellationHours: 24,
        includesBreakfast: false,
        linenIncluded: true
      },
      {
        id: 'rm-202',
        name: 'Superior 4-Bed Mixed Dorm',
        category: 'mixed_dorm',
        capacity: 4,
        pricePerNight: 38,
        depositPercentage: 15,
        availableBeds: 3,
        features: ['High ceiling room', 'Balcony with street view', 'Super thick memory foam mattress', 'Large personal locker'],
        freeCancellationHours: 24,
        includesBreakfast: true,
        linenIncluded: true
      }
    ],
    events: [
      {
        id: 'ev-201',
        title: 'Famous 3-Course Chef Dinner & Pre-Drinks',
        time: '20:30 - 22:30',
        day: 'Tonight',
        category: 'Food',
        description: 'Tired of eating alone? Join 60+ guests for freshly made paella, salad, dessert and unlimited wine for 1 hour.',
        isFree: false,
        attendeesCount: 45
      }
    ],
    reviews: [
      {
        id: 'rev-201',
        authorName: 'Sarah Jenkins',
        authorNationality: 'USA',
        authorFlag: '🇺🇸',
        authorType: 'Solo Traveler',
        rating: 10.0,
        date: '3 days ago',
        roomStayed: 'Superior 4-Bed Mixed Dorm',
        comment: 'If you are travelling solo, BOOK THIS IMMEDIATELY! Within 15 minutes of arriving, I was sitting with 10 people from Canada, Japan, and Brazil having sangria. Beds are private pods with curtains. Cleanest hostel I have ever seen.',
        helpfulCount: 56
      }
    ],
    coordinates: { lat: 41.4011, lng: 2.1668 }
  },
  {
    id: 'hostel-lis-1',
    name: 'Goodmorning Solo Traveler Hostel',
    city: 'Lisbon',
    country: 'Portugal',
    address: 'Praça dos Restauradores 65, Santa Maria Maior, 1250-188 Lisbon',
    distanceToCenterKm: 0.2,
    nearestMetro: 'Restauradores (Blue Line) - 30m',
    neighborhood: 'Baixa & Chiado',
    vibes: ['Chill & Relaxed', 'Party & Nightlife', 'Foodie'],
    heroImage: 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80'
    ],
    ratings: {
      overall: 9.8,
      ratingCategory: 'Superb',
      reviewCount: 5210,
      atmosphere: 9.9,
      staff: 9.9,
      cleanliness: 9.7,
      location: 9.9,
      facilities: 9.6,
      valueForMoney: 9.8,
      security: 9.9,
    },
    minPricePerNight: 29,
    currency: '€',
    description: 'Winner of the World\'s Best Atmosphere Award! Located right in Restauradores Square. Renowned for all-you-can-eat fresh waffle breakfasts every morning, free beer & sangria hours, and home-cooked Portuguese family dinners.',
    socialHighlights: {
      travelersGoingCount: 44,
      activeLinkupsCount: 7,
      upcomingEventsCount: 3,
    },
    amenities: [
      'Free Fresh Waffles Breakfast Every Morning',
      'Free 1-Hour Sangria & Beer Social Hour',
      'Cozy Pod Beds with Curtains',
      'Luggage Storage with Security Lock',
      'Elevator in Heritage Building',
      'Superfast Fiber Wi-Fi'
    ],
    houseRules: {
      checkIn: '15:00',
      checkOut: '12:00 (Late check-out!)',
      curfew: 'No curfew',
      agePolicy: '18+'
    },
    rooms: [
      {
        id: 'rm-lis-1',
        name: 'Pod 6-Bed Mixed Dorm',
        category: 'mixed_dorm',
        capacity: 6,
        pricePerNight: 29,
        depositPercentage: 15,
        availableBeds: 4,
        features: ['Full blackout curtain', 'Power sockets inside pod', 'Under-bed large luggage drawer', 'Keyless digital code lock'],
        freeCancellationHours: 24,
        includesBreakfast: true,
        linenIncluded: true
      },
      {
        id: 'rm-lis-2',
        name: 'Pod 4-Bed Female Dorm',
        category: 'female_dorm',
        capacity: 4,
        pricePerNight: 35,
        depositPercentage: 15,
        availableBeds: 2,
        features: ['Female only wing', 'Private vanity area with hair dryer', 'Free towels included', 'City square view'],
        freeCancellationHours: 24,
        includesBreakfast: true,
        linenIncluded: true
      }
    ],
    events: [
      {
        id: 'ev-lis-1',
        title: 'Free Sangria & Portuguese Tapas Hour',
        time: '19:00 - 20:00',
        day: 'Tonight',
        category: 'Food',
        description: 'Unlimited sangria and freshly prepared Portuguese snacks in the living room lounge. The best way to meet everyone!',
        isFree: true,
        attendeesCount: 38
      }
    ],
    reviews: [
      {
        id: 'rev-lis-1',
        authorName: 'Camille Dupont',
        authorNationality: 'France',
        authorFlag: '🇫🇷',
        authorType: 'Solo Traveler',
        rating: 10.0,
        date: 'Yesterday',
        roomStayed: 'Pod 4-Bed Female Dorm',
        comment: 'I cried when I had to check out. The staff treats everyone like family. The free waffles in the morning and sangria at night create an instant bond between travelers. 11/10 would stay again!',
        helpfulCount: 71
      }
    ],
    coordinates: { lat: 38.7153, lng: -9.1418 }
  },
  {
    id: 'hostel-tyo-1',
    name: 'Nui. Social Lounge & Bunk Hostel',
    city: 'Tokyo',
    country: 'Japan',
    address: '2-14-13 Kuramae, Taito-ku, Tokyo 111-0051',
    distanceToCenterKm: 2.8,
    nearestMetro: 'Kuramae Station (Asakusa Line) - 2 min walk',
    neighborhood: 'Kuramae & Asakusa',
    vibes: ['Boutique & Design', 'Chill & Relaxed', 'Digital Nomad & Coworking'],
    heroImage: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1000&q=80'
    ],
    ratings: {
      overall: 9.5,
      ratingCategory: 'Superb',
      reviewCount: 2980,
      atmosphere: 9.6,
      staff: 9.8,
      cleanliness: 9.9,
      location: 9.3,
      facilities: 9.6,
      valueForMoney: 9.5,
      security: 9.9,
    },
    minPricePerNight: 36,
    currency: '€',
    description: 'A converted historic toy warehouse turned minimalist timber haven. Ground floor features a specialty pour-over cafe by day and an artisan craft beer bar by night, bustling with international travelers and Tokyo locals alike.',
    socialHighlights: {
      travelersGoingCount: 31,
      activeLinkupsCount: 5,
      upcomingEventsCount: 2,
    },
    amenities: [
      'Ground Floor Craft Coffee & Bar',
      'Japanese Hinoki Cedar Bunk Pods',
      'Ultra Quiet Sleeping Floors',
      'Riverwalk Distance to Asakusa',
      'Free High-Speed Wi-Fi',
      'Communal Kitchen & Dining Deck',
      'Bicycle Rental on Site'
    ],
    houseRules: {
      checkIn: '16:00 - 23:00',
      checkOut: '11:00',
      curfew: 'No curfew with night code',
      agePolicy: '18+'
    },
    rooms: [
      {
        id: 'rm-tyo-1',
        name: 'Cedar Wood Capsule Bunk (Mixed)',
        category: 'mixed_dorm',
        capacity: 8,
        pricePerNight: 36,
        depositPercentage: 15,
        availableBeds: 3,
        features: ['Natural cedar wood interior', 'Noren privacy drape', 'Universal power outlet & lamp', 'High security electronic lock box'],
        freeCancellationHours: 48,
        includesBreakfast: false,
        linenIncluded: true
      },
      {
        id: 'rm-tyo-2',
        name: 'Female Capsule Bunk (Quiet Floor)',
        category: 'female_dorm',
        capacity: 6,
        pricePerNight: 42,
        depositPercentage: 15,
        availableBeds: 2,
        features: ['Dedicated female floor with keycard', 'Powder room with organic shampoo & conditioner', 'Sound-dampening acoustic lining'],
        freeCancellationHours: 48,
        includesBreakfast: false,
        linenIncluded: true
      }
    ],
    events: [
      {
        id: 'ev-tyo-1',
        title: 'Asakusa Sensoji Night Photo Walk & Ramen',
        time: '20:00 - 22:30',
        day: 'Tonight',
        category: 'Culture',
        description: 'Explore the illuminated ancient temple grounds without the daytime crowds, followed by hot tonkotsu ramen.',
        isFree: true,
        attendeesCount: 16
      }
    ],
    reviews: [
      {
        id: 'rev-tyo-1',
        authorName: 'David Chen',
        authorNationality: 'Singapore',
        authorFlag: '🇸🇬',
        authorType: 'Solo Traveler',
        rating: 9.8,
        date: '5 days ago',
        roomStayed: 'Cedar Wood Capsule Bunk',
        comment: 'Spectacular vibe. The cafe downstairs is one of the coolest spots in Tokyo. The bunk beds are completely enclosed in cedar wood so you sleep like a baby. Super easy to strike up a conversation at the bar in the evening.',
        helpfulCount: 39
      }
    ],
    coordinates: { lat: 35.7032, lng: 139.7915 }
  },
  {
    id: 'hostel-bali-1',
    name: 'Tribal Bali Nomad Villa & Coworking',
    city: 'Bali',
    country: 'Indonesia',
    address: 'Jl. Pantai Pererenan, Canggu, Bali 80351',
    distanceToCenterKm: 0.8,
    nearestMetro: 'Scooter / Gojek pickup zone',
    neighborhood: 'Pererenan Beach',
    vibes: ['Digital Nomad & Coworking', 'Chill & Relaxed', 'Active & Adventure'],
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80'
    ],
    ratings: {
      overall: 9.7,
      ratingCategory: 'Superb',
      reviewCount: 2150,
      atmosphere: 9.8,
      staff: 9.9,
      cleanliness: 9.7,
      location: 9.5,
      facilities: 9.9,
      valueForMoney: 9.8,
      security: 9.7,
    },
    minPricePerNight: 24,
    currency: '€',
    description: 'Custom-built for remote workers and creative backpackers. Infinity lap pool overlooking rice terraces, ergonomic Herman Miller desks with dedicated gigabit fiber, sunset cocktails, and weekly surf trips.',
    socialHighlights: {
      travelersGoingCount: 46,
      activeLinkupsCount: 9,
      upcomingEventsCount: 4,
    },
    amenities: [
      'Gigabit Fiber Wi-Fi + Backup Generator',
      'Infinity Pool & Sun Loungers',
      'Ergonomic Air-Conditioned Coworking Pods',
      'Surfboard Storage & Rental',
      'Healthy Cafe (Smoothie Bowls & Poke)',
      'Yoga Shala with Free Morning Sessions'
    ],
    houseRules: {
      checkIn: '14:00',
      checkOut: '11:00',
      curfew: 'No curfew',
      agePolicy: '18+'
    },
    rooms: [
      {
        id: 'rm-bali-1',
        name: 'Air-Con Pod 8-Bed Mixed Dorm',
        category: 'mixed_dorm',
        capacity: 8,
        pricePerNight: 24,
        depositPercentage: 15,
        availableBeds: 4,
        features: ['Full sliding privacy shutter', 'High-power AC', 'Personal locker with power socket inside', 'Rain shower ensuite'],
        freeCancellationHours: 24,
        includesBreakfast: true,
        linenIncluded: true
      }
    ],
    events: [
      {
        id: 'ev-bali-1',
        title: 'Sunset Surf Session & Beach Bonfire',
        time: '17:30 - 20:30',
        day: 'Tonight',
        category: 'Outdoors',
        description: 'Paddle out together at Pererenan peak, followed by coconut drinks and acoustic guitar on the sand.',
        isFree: true,
        attendeesCount: 22
      }
    ],
    reviews: [
      {
        id: 'rev-bali-1',
        authorName: 'Felix Berger',
        authorNationality: 'Switzerland',
        authorFlag: '🇨🇭',
        authorType: 'Digital Nomad',
        rating: 10.0,
        date: '4 days ago',
        roomStayed: 'Air-Con Pod 8-Bed Mixed Dorm',
        comment: 'Best hostel in Southeast Asia for digital nomads hands down! Work in the AC glass room with 400 Mbps internet all day, then jump straight into the pool with incredible people from all over the world.',
        helpfulCount: 63
      }
    ],
    coordinates: { lat: -8.6539, lng: 115.1278 }
  }
];

export const MOCK_LINKUPS: Linkup[] = [
  {
    id: 'link-1',
    title: 'Sunset Beers & Tapas at Bunkers del Carmel',
    hostelId: 'hostel-bcn-1',
    hostelName: 'Casa Gracia',
    city: 'Barcelona',
    creator: MOCK_TRAVELERS[0], // Elena
    category: 'Nightlife',
    date: 'Today',
    time: '18:15',
    locationName: 'Meet at Hostel Lobby (Bus V17 to Bunkers)',
    description: 'Bringing some Estrella Damm beers, olives and chips up to the old civil war bunkers for the best 360 panoramic sunset over Barcelona. Everyone is welcome to join!',
    attendees: [MOCK_TRAVELERS[0], MOCK_TRAVELERS[1], CURRENT_USER],
    maxAttendees: 15,
    isJoined: true
  },
  {
    id: 'link-2',
    title: 'Late Night Churros & Speakeasy Bar Hunt',
    hostelId: 'hostel-bcn-1',
    hostelName: 'Casa Gracia',
    city: 'Barcelona',
    creator: MOCK_TRAVELERS[1], // Liam
    category: 'Food & Drinks',
    date: 'Tonight',
    time: '22:30',
    locationName: 'Bar del Pla / El Born Alleyways',
    description: 'Found a secret speakeasy behind a pastrami sandwich shop, then grabbing fresh hot churros con chocolate at Churreria San Roman. Let\'s go!',
    attendees: [MOCK_TRAVELERS[1], MOCK_TRAVELERS[2]],
    maxAttendees: 8,
    isJoined: false
  },
  {
    id: 'link-3',
    title: 'Morning Park Güell Sunrise Photo Walk',
    hostelId: 'hostel-bcn-2',
    hostelName: 'Yeah Barcelona',
    city: 'Barcelona',
    creator: MOCK_TRAVELERS[3], // Kenji
    category: 'Culture & Sightseeing',
    date: 'Tomorrow',
    time: '07:30',
    locationName: 'Park Güell Main Monumental Gate',
    description: 'Entering early before the big crowds arrive to capture Gaudí\'s mosaic lizard and serpentine bench in the golden morning light. Coffee afterwards at a terrace.',
    attendees: [MOCK_TRAVELERS[3], MOCK_TRAVELERS[0]],
    maxAttendees: 10,
    isJoined: false
  },
  {
    id: 'link-4',
    title: 'Coworking Sprint & Specialty Coffee at Nomad Frutas',
    hostelId: 'hostel-bcn-1',
    hostelName: 'Casa Gracia',
    city: 'Barcelona',
    creator: CURRENT_USER,
    category: 'Coworking & Coffee',
    date: 'Tomorrow',
    time: '10:00',
    locationName: 'Nomad Coffee Lab (Poblenou)',
    description: '2 hours of focused deep work followed by Ethiopian batch brew coffee tasting and lunch around Poblenou design district.',
    attendees: [CURRENT_USER, MOCK_TRAVELERS[1]],
    maxAttendees: 6,
    isJoined: true
  },
  {
    id: 'link-5',
    title: 'Bogatell Beach Volleyball & Sunset Swim',
    hostelId: 'hostel-bcn-2',
    hostelName: 'Yeah Barcelona',
    city: 'Barcelona',
    creator: MOCK_TRAVELERS[2], // Sofia
    category: 'Outdoors & Adventure',
    date: 'Saturday',
    time: '16:00',
    locationName: 'Bogatell Beach Court #3',
    description: 'Friendly casual volleyball game on the sand! All skill levels welcome, bringing a ball and a Bluetooth speaker.',
    attendees: [MOCK_TRAVELERS[2], MOCK_TRAVELERS[1], MOCK_TRAVELERS[3]],
    maxAttendees: 12,
    isJoined: false
  }
];

export const MOCK_CHANNELS = [
  {
    id: 'hostel-bcn-1',
    type: 'hostel',
    name: 'Casa Gracia Guests Chat (Nov 2026)',
    hostelName: 'Casa Gracia Social Hub',
    subtitle: '38 travelers staying this week',
    badge: 'Property Group',
    unreadCount: 2,
    avatar: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'city-barcelona',
    type: 'city',
    name: 'Barcelona Solo Travelers Roam',
    hostelName: 'All Hostels Citywide',
    subtitle: '1,420 travelers currently in Barcelona',
    badge: 'City Roam',
    unreadCount: 0,
    avatar: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'dm-trav-1',
    type: 'dm',
    name: 'Elena Rostova 🇩🇪',
    hostelName: 'Staying at Casa Gracia',
    subtitle: 'Online • Check-out Nov 10',
    badge: 'Direct Message',
    unreadCount: 1,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    travelerId: 'trav-1'
  },
  {
    id: 'dm-trav-2',
    type: 'dm',
    name: 'Liam Murphy 🇮🇪',
    hostelName: 'Staying at Casa Gracia',
    subtitle: 'Last seen 20m ago',
    badge: 'Direct Message',
    unreadCount: 0,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    travelerId: 'trav-2'
  }
];

export const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  'hostel-bcn-1': [
    {
      id: 'm1',
      channelId: 'hostel-bcn-1',
      sender: MOCK_TRAVELERS[1], // Liam
      content: 'Hey everyone! Just checked into room 204. The rooftop terrace view is unreal! Who is down for pre-drinks before the sangria hour at 7:30?',
      timestamp: '16:42'
    },
    {
      id: 'm2',
      channelId: 'hostel-bcn-1',
      sender: MOCK_TRAVELERS[0], // Elena
      content: 'I\'m at the rooftop right now reading on the sunbed! Come up, the breeze is so nice ☀️',
      timestamp: '16:48'
    },
    {
      id: 'm3',
      channelId: 'hostel-bcn-1',
      sender: MOCK_TRAVELERS[2], // Sofia
      content: 'I just landed at El Prat airport! Taking the Aerobus into Placa Catalunya now. Can someone confirm if there are towels available or do we rent them?',
      timestamp: '17:10'
    },
    {
      id: 'm4',
      channelId: 'hostel-bcn-1',
      sender: {
        id: 'staff-1',
        name: 'Carlos (Reception Host)',
        age: 29,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        nationality: 'Spain',
        flag: '🇪🇸',
        bio: 'Hostel coordinator',
        languages: ['Spanish', 'English'],
        travelStyle: ['Hostel Crew'],
        visitedCountriesCount: 15,
        isHostelStaff: true
      },
      content: 'Hola Sofia! Welcome to Barcelona! Towels are included in female dorms, or €2 deposit at front desk for mixed dorms. Safe travels from the airport, see you soon!',
      timestamp: '17:12'
    },
    {
      id: 'm5',
      channelId: 'hostel-bcn-1',
      sender: CURRENT_USER,
      content: 'Awesome! I created a Linkup for sunset at Bunkers del Carmel around 6:15pm if anyone wants to join Elena, Liam and me!',
      timestamp: '17:25',
      isOwn: true
    }
  ],
  'city-barcelona': [
    {
      id: 'cm-1',
      channelId: 'city-barcelona',
      sender: MOCK_TRAVELERS[3], // Kenji
      content: 'Quick tip for anyone visiting Sagrada Família: book your ticket 3 days in advance online, otherwise they sell out on the same day!',
      timestamp: '14:20'
    },
    {
      id: 'cm-2',
      channelId: 'city-barcelona',
      sender: MOCK_TRAVELERS[1],
      content: 'Also, the T-Casual 10-ride metro ticket is only ~€12 and works on all buses and trains inside Zone 1. Total game changer.',
      timestamp: '15:05'
    }
  ],
  'dm-trav-1': [
    {
      id: 'dm1-1',
      channelId: 'dm-trav-1',
      sender: MOCK_TRAVELERS[0],
      content: 'Hey Alex! Saw your profile says you do photography. I am bringing my film camera up to the Bunkers meetup today!',
      timestamp: '16:55'
    },
    {
      id: 'dm1-2',
      channelId: 'dm-trav-1',
      sender: CURRENT_USER,
      content: 'That\'s awesome Elena! 35mm? The light up there around 6:45pm is going to be golden. See you downstairs in 20 mins!',
      timestamp: '17:02',
      isOwn: true
    },
    {
      id: 'dm1-3',
      channelId: 'dm-trav-1',
      sender: MOCK_TRAVELERS[0],
      content: 'Yes, Kodak Gold 200! See you by the lounge piano! 🙌',
      timestamp: '17:04'
    }
  ],
  'dm-trav-2': [
    {
      id: 'dm2-1',
      channelId: 'dm-trav-2',
      sender: MOCK_TRAVELERS[1],
      content: 'Hey mate! I saw your linkup for coworking tomorrow morning at Nomad Coffee. I am 100% in, need to push a code release before lunch.',
      timestamp: '15:30'
    },
    {
      id: 'dm2-2',
      channelId: 'dm-trav-2',
      sender: CURRENT_USER,
      content: 'Sounds good Liam! They have great tables and strong wifi in the back courtyard. Let\'s grab breakfast at 9:30 first.',
      timestamp: '15:45',
      isOwn: true
    }
  ]
};

export const INITIAL_BOOKINGS: BookingReservation[] = [
  {
    id: 'res-bcn-8849',
    hostel: MOCK_HOSTELS[0], // Casa Gracia
    room: MOCK_HOSTELS[0].rooms[0],
    checkIn: '2026-11-06',
    checkOut: '2026-11-10',
    nightsCount: 4,
    guestsCount: 1,
    totalPrice: 112,
    depositPaid: 16.8,
    payOnArrival: 95.2,
    bookedAt: '2026-11-01',
    status: 'Confirmed',
    bookingReference: 'RT-BCN-9412A'
  }
];
