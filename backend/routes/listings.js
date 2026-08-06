const express = require('express');
const Listing = require('../models/Listing');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET all listings (with search & filter parameters)
router.get('/', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, guests } = req.query;

    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.city': { $regex: search, $options: 'i' } },
        { 'location.country': { $regex: search, $options: 'i' } },
      ];
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (guests) {
      filter.guests = { $gte: Number(guests) };
    }

    const listings = await Listing.find(filter)
      .populate('host', 'name avatar email isHost bio')
      .sort({ createdAt: -1 });

    res.json(listings);
  } catch (error) {
    console.error('Fetch listings error:', error);
    res.status(500).json({ message: 'Error fetching listings', error: error.message });
  }
});

// GET host's own listings
router.get('/host/my-listings', authMiddleware, async (req, res) => {
  try {
    const listings = await Listing.find({ host: req.user.id }).sort({ createdAt: -1 });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching host listings', error: error.message });
  }
});

// GET single listing by ID
router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('host', 'name avatar email isHost bio');
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching listing details', error: error.message });
  }
});

// POST create new listing (Auth required)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      propertyType,
      city,
      country,
      address,
      price,
      guests,
      bedrooms,
      beds,
      baths,
      images,
      amenities,
    } = req.body;

    if (!title || !description || !city || !country || !price || !images || images.length === 0) {
      return res.status(400).json({ message: 'Please provide all required fields and at least one image.' });
    }

    // Auto-update user isHost status if not already set
    await User.findByIdAndUpdate(req.user.id, { isHost: true });

    const newListing = await Listing.create({
      title,
      description,
      category: category || 'Beachfront',
      propertyType: propertyType || 'Entire place',
      location: { city, country, address: address || '' },
      price: Number(price),
      guests: Number(guests) || 2,
      bedrooms: Number(bedrooms) || 1,
      beds: Number(beds) || 1,
      baths: Number(baths) || 1,
      images,
      amenities: Array.isArray(amenities) ? amenities : (amenities ? amenities.split(',').map(s => s.trim()) : []),
      host: req.user.id,
      rating: 5.0,
      reviewCount: 0,
    });

    const populatedListing = await Listing.findById(newListing._id).populate('host', 'name avatar email isHost bio');

    res.status(201).json(populatedListing);
  } catch (error) {
    console.error('Create listing error:', error);
    res.status(500).json({ message: 'Error creating listing', error: error.message });
  }
});

// PUT update listing (Auth required & host check)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (listing.host.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized. You can only edit your own listings.' });
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    ).populate('host', 'name avatar email isHost bio');

    res.json(updatedListing);
  } catch (error) {
    res.status(500).json({ message: 'Error updating listing', error: error.message });
  }
});

// DELETE listing (Auth required & host check)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    if (listing.host.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized. You can only delete your own listings.' });
    }

    await Listing.findByIdAndDelete(req.params.id);
    res.json({ message: 'Listing deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting listing', error: error.message });
  }
});

module.exports = router;
