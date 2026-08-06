const express = require('express');
const Review = require('../models/Review');
const Listing = require('../models/Listing');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET reviews for a listing
router.get('/listing/:listingId', async (req, res) => {
  try {
    const reviews = await Review.find({ listing: req.params.listingId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reviews', error: error.message });
  }
});

// POST review for a listing (Protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { listingId, rating, comment } = req.body;

    if (!listingId || !rating || !comment) {
      return res.status(400).json({ message: 'Listing ID, rating, and comment are required.' });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    const review = await Review.create({
      listing: listingId,
      user: req.user.id,
      rating: Number(rating),
      comment,
    });

    // Re-calculate average rating for listing
    const reviews = await Review.find({ listing: listingId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    listing.rating = Number(avgRating.toFixed(2));
    listing.reviewCount = reviews.length;
    await listing.save();

    const populatedReview = await Review.findById(review._id).populate('user', 'name avatar');

    res.status(201).json(populatedReview);
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ message: 'Error submitting review', error: error.message });
  }
});

module.exports = router;
