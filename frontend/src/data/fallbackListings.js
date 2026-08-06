export const fallbackProperties = [
  {
    _id: 'sample-1',
    title: 'Arabian Sea View Luxury Penthouse on Marine Drive',
    description: 'Ultra-luxury sea-facing penthouse offering panoramic 270-degree views of the Queens Necklace in Mumbai. Features floor-to-ceiling glass walls, private rooftop jacuzzi, Italian marble floors, and 24/7 concierge.',
    category: 'Iconic Cities',
    propertyType: 'Entire penthouse',
    location: { city: 'Mumbai', country: 'India', address: 'Marine Drive, South Mumbai' },
    price: 450,
    guests: 6,
    bedrooms: 3,
    beds: 4,
    baths: 3.5,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Sea view', 'Jacuzzi', 'Elevator', 'Private parking', 'Air conditioning', 'Chef on call'],
    isMansion: true,
    ownerServices: ['On-Demand Private Chef', 'Luxury Butler & Concierge', 'Housekeeping & Turn-Down'],
    rating: 4.97,
    reviewCount: 42,
    host: {
      _id: 'host-1',
      name: 'Harshit Patel',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'harshit@airbnb.com',
      isHost: true,
      bio: 'Superhost & Luxury Property Specialist'
    }
  },
  {
    _id: 'sample-2',
    title: 'Heritage Lutyens Bungalow with Private Pool & Courtyard',
    description: 'A magnificent heritage estate situated in prestigious Lutyens Delhi. Sprawling lush gardens, private swimming pool, colonial-era high ceilings, antique mahogany decor, and private security detail.',
    category: 'Mansions',
    propertyType: 'Entire mansion estate',
    location: { city: 'New Delhi', country: 'India', address: 'Amrita Shergill Marg' },
    price: 680,
    guests: 10,
    bedrooms: 5,
    beds: 6,
    baths: 5,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Swimming pool', 'Private garden', 'Security guards', 'Fireplace', 'Free parking', 'Butler service'],
    isMansion: true,
    ownerServices: ['On-Demand Private Chef', 'Luxury Butler & Concierge', 'Private Security Detail'],
    rating: 4.98,
    reviewCount: 36,
    host: {
      _id: 'host-1',
      name: 'Harshit Patel',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'harshit@airbnb.com',
      isHost: true,
      bio: 'Superhost & Luxury Property Specialist'
    }
  },
  {
    _id: 'sample-3',
    title: 'Indiranagar Tech Glass Villa with Zen Rooftop Garden',
    description: 'Contemporary architectural gem in Bengaluru’s vibrant Indiranagar. High-speed gigabit fiber internet, smart home automation, private plunge pool, and lush indoor tropical garden courtyard.',
    category: 'Design',
    propertyType: 'Entire villa',
    location: { city: 'Bengaluru', country: 'India', address: '100 Feet Road, Indiranagar' },
    price: 320,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 3,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Smart home automation', 'Private pool', 'EV charger', 'Air conditioning', 'Workstations'],
    isMansion: false,
    ownerServices: ['Housekeeping & Turn-Down'],
    rating: 4.93,
    reviewCount: 28,
    host: {
      _id: 'host-1',
      name: 'Harshit Patel',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'harshit@airbnb.com',
      isHost: true,
      bio: 'Superhost & Luxury Property Specialist'
    }
  },
  {
    _id: 'sample-4',
    title: 'Royal Nizami Heritage Mansion in Jubilee Hills',
    description: 'Opulent palace-inspired residence in Hyderabad’s elite Jubilee Hills. Features grand marble columns, private home theater, infinity swimming pool, and traditional royal Hyderabadi dining experiences.',
    category: 'Mansions',
    propertyType: 'Entire palace mansion',
    location: { city: 'Hyderabad', country: 'India', address: 'Road No. 36, Jubilee Hills' },
    price: 590,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 4.5,
    images: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Home theater', 'Private pool', 'Free parking', 'Air conditioning', 'Chef on call'],
    isMansion: true,
    ownerServices: ['On-Demand Private Chef', 'Luxury Butler & Concierge'],
    rating: 4.96,
    reviewCount: 31,
    host: {
      _id: 'host-1',
      name: 'Harshit Patel',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'harshit@airbnb.com',
      isHost: true,
      bio: 'Superhost & Luxury Property Specialist'
    }
  },
  {
    _id: 'sample-5',
    title: 'East Coast Road Oceanfront Villa with Private Beach Access',
    description: 'Serene beach sanctuary located on Chennai’s famous ECR. Private pathway directly onto white sand beach, beachfront infinity pool, sea-view balconies, and coconut palm groves.',
    category: 'Beachfront',
    propertyType: 'Entire villa',
    location: { city: 'Chennai', country: 'India', address: 'ECR, Neelankarai' },
    price: 380,
    guests: 8,
    bedrooms: 4,
    beds: 4,
    baths: 4,
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Private beach access', 'Pool', 'Air conditioning', 'Ocean view', 'BBQ grill'],
    isMansion: false,
    ownerServices: ['Housekeeping & Turn-Down', 'Pool & Heated Spa Care'],
    rating: 4.91,
    reviewCount: 22,
    host: {
      _id: 'host-1',
      name: 'Harshit Patel',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'harshit@airbnb.com',
      isHost: true,
      bio: 'Superhost & Luxury Property Specialist'
    }
  },
  {
    _id: 'sample-6',
    title: 'Portuguese Heritage Beachfront Villa in Anjuna',
    description: '18th-century restored Portuguese estate nestled right on Anjuna beach in Goa. Private swimming pool, lush tropical gardens, outdoor cabana lounge, and private yacht charter dispatches.',
    category: 'Beachfront',
    propertyType: 'Entire villa estate',
    location: { city: 'Goa', country: 'India', address: 'Anjuna Beach Road' },
    price: 550,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 4,
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Private pool', 'Beachfront', 'Cabana', 'Barbecue', 'Yacht rental option'],
    isMansion: true,
    ownerServices: ['On-Demand Private Chef', 'Airport & Yacht Chauffeur', 'Pool & Heated Spa Care'],
    rating: 4.99,
    reviewCount: 58,
    host: {
      _id: 'host-1',
      name: 'Harshit Patel',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      email: 'harshit@airbnb.com',
      isHost: true,
      bio: 'Superhost & Luxury Property Specialist'
    }
  }
];

export const getFilteredFallbackListings = (category, searchFilters = {}) => {
  let items = [...fallbackProperties];

  if (category && category !== 'All') {
    items = items.filter(i => i.category === category);
  }

  if (searchFilters.search) {
    const s = searchFilters.search.toLowerCase();
    items = items.filter(
      i =>
        i.title.toLowerCase().includes(s) ||
        i.description.toLowerCase().includes(s) ||
        i.location.city.toLowerCase().includes(s)
    );
  }

  return items;
};
