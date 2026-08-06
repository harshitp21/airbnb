const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Beachfront',
        'Iconic Cities',
        'Cabins',
        'Trending',
        'Countryside',
        'Lakefront',
        'Mansions',
        'Amazing Pools',
        'Tropical',
        'Design',
      ],
      default: 'Beachfront',
    },
    propertyType: {
      type: String,
      default: 'Entire villa',
    },
    location: {
      city: { type: String, required: true },
      country: { type: String, required: true },
      address: { type: String, default: '' },
    },
    price: {
      type: Number,
      required: [true, 'Price per night is required'],
      min: 1,
    },
    guests: {
      type: Number,
      required: true,
      default: 2,
    },
    bedrooms: {
      type: Number,
      default: 1,
    },
    beds: {
      type: Number,
      default: 1,
    },
    baths: {
      type: Number,
      default: 1,
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    amenities: [
      {
        type: String,
      },
    ],
    isMansion: {
      type: Boolean,
      default: false,
    },
    ownerServices: [
      {
        type: String,
      },
    ],
    blockedDates: [
      {
        type: Date,
      },
    ],
    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      default: 4.8,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Listing', listingSchema);
