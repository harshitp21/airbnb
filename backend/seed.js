const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Listing = require('./models/Listing');
const Review = require('./models/Review');
const Booking = require('./models/Booking');

const sampleProperties = [
  // Indian Metropolitan Cities Properties
  {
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
    reviewCount: 42
  },
  {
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
    reviewCount: 36
  },
  {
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
    reviewCount: 28
  },
  {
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
    reviewCount: 31
  },
  {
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
    reviewCount: 22
  },
  {
    title: 'Colonial Victorian Mansion in Ballygunge',
    description: 'Carefully restored 1920s colonial bungalow in Kolkata’s cultural heart. Teak wood furniture, grand piano room, private courtyard garden, and authentic Bengali culinary catering.',
    category: 'Countryside',
    propertyType: 'Entire heritage house',
    location: { city: 'Kolkata', country: 'India', address: 'Ballygunge Circular Road' },
    price: 290,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 3,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Courtyard garden', 'Grand piano', 'Air conditioning', 'Breakfast included'],
    isMansion: false,
    ownerServices: ['On-Demand Private Chef'],
    rating: 4.89,
    reviewCount: 19
  },
  {
    title: 'Koregaon Park Hillside Villa with Private Deck & Jacuzzi',
    description: 'Chic secluded retreat in Pune’s upscale Koregaon Park. Surrounded by old banyan trees, private outdoor Jacuzzi, glass sunroom, and designer interior furnishings.',
    category: 'Trending',
    propertyType: 'Entire villa',
    location: { city: 'Pune', country: 'India', address: 'Lane 7, Koregaon Park' },
    price: 310,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Jacuzzi', 'Private deck', 'Air conditioning', 'Free parking'],
    isMansion: false,
    ownerServices: ['Housekeeping & Turn-Down'],
    rating: 4.94,
    reviewCount: 25
  },
  {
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
    reviewCount: 58
  },

  // International Iconic Stays
  {
    title: 'Modern Oceanfront Villa with Infinity Pool',
    description: 'Experience pure luxury in this architectural masterpiece situated right on the cliffside overlooking Malibu waters. Features expansive glass walls, heated infinity pool, private beach access, chef kitchen, and panoramic sunset views.',
    category: 'Beachfront',
    propertyType: 'Entire villa',
    location: { city: 'Malibu', country: 'United States', address: '1024 Ocean Boulevard' },
    price: 650,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 4,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Pool', 'Hot tub', 'Free parking', 'Air conditioning', 'Ocean view'],
    isMansion: true,
    ownerServices: ['On-Demand Private Chef', 'Luxury Butler & Concierge'],
    rating: 4.96,
    reviewCount: 38
  },
  {
    title: 'Luxury Alpine Glass Cabin in Swiss Alps',
    description: 'A cozy minimalist retreat tucked into snow-capped pine forests. Features floor-to-ceiling panoramic mountain windows, indoor fireplace, sauna, outdoor cedar hot tub, and ski-in/ski-out convenience.',
    category: 'Cabins',
    propertyType: 'Entire cabin',
    location: { city: 'Zermatt', country: 'Switzerland', address: 'Mattenstrasse 45' },
    price: 420,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Wifi', 'Fireplace', 'Sauna', 'Hot tub', 'Ski-in/Ski-out', 'Mountain view'],
    isMansion: false,
    ownerServices: ['Housekeeping & Turn-Down'],
    rating: 4.92,
    reviewCount: 29
  }
];

async function seedDatabase(dbUri) {
  try {
    if (dbUri) {
      await mongoose.connect(dbUri);
    }
    console.log('🌱 Connected to MongoDB for seeding Indian Metropolitan Cities...');

    await User.deleteMany({});
    await Listing.deleteMany({});
    await Review.deleteMany({});
    await Booking.deleteMany({});

    console.log('Cleared existing data.');

    // Create demo users
    const hashedPassword = await bcrypt.hash('password123', 10);

    const hostUser = await User.create({
      name: 'Priya Sharma',
      email: 'host@airbnb.com',
      password: hashedPassword,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      isHost: true,
      bio: 'Luxury Mansion Host across Mumbai, Delhi, Bengaluru, and Goa. Dedicated to providing 5-star royal experiences.',
    });

    const guestUser = await User.create({
      name: 'Rohan Mehta',
      email: 'guest@airbnb.com',
      password: hashedPassword,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
      isHost: false,
      bio: 'Entrepreneur & luxury travel lover exploring metropolitan cities across India.',
    });

    console.log(`Created Host user: ${hostUser.email} (Password: password123)`);
    console.log(`Created Guest user: ${guestUser.email} (Password: password123)`);

    // Create sample listings
    const createdListings = [];
    for (const prop of sampleProperties) {
      const listing = await Listing.create({
        ...prop,
        host: hostUser._id,
      });
      createdListings.push(listing);
    }

    console.log(`Successfully seeded ${createdListings.length} Indian Metropolitan and global luxury properties!`);

    // Seed sample reviews
    if (createdListings.length > 0) {
      await Review.create({
        listing: createdListings[0]._id,
        user: guestUser._id,
        rating: 5,
        comment: 'Staying at this Marine Drive penthouse was unbelievable! Waking up to the Arabian Sea and the Queens Necklace skyline was unforgettable.',
      });

      await Review.create({
        listing: createdListings[1]._id,
        user: guestUser._id,
        rating: 5,
        comment: 'Pure luxury in Lutyens Delhi. The private pool, butler service, and lush green estate made our family stay spectacular.',
      });
    }

    console.log('Indian Metropolitan Cities database seeding completed successfully! ✨');
  } catch (error) {
    console.error('Seeding error:', error);
  }
}

if (require.main === module) {
  const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/airbnb_clone';
  seedDatabase(MONGO_URI).then(() => process.exit(0));
}

module.exports = seedDatabase;
module.exports.seedDatabase = seedDatabase;
module.exports.sampleProperties = sampleProperties;
