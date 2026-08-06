const express = require('express');
const Booking = require('../models/Booking');
const Listing = require('../models/Listing');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Create new booking (Protected)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { listingId, checkIn, checkOut, guests } = req.body;

    if (!listingId || !checkIn || !checkOut) {
      return res.status(400).json({ message: 'Listing ID, Check-in, and Check-out dates are required.' });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    if (start >= end) {
      return res.status(400).json({ message: 'Check-out date must be after Check-in date.' });
    }

    // Check for conflicting bookings
    const existingConflict = await Booking.findOne({
      listing: listingId,
      status: 'Confirmed',
      $or: [
        { checkIn: { $lt: end }, checkOut: { $gt: start } },
      ],
    });

    if (existingConflict) {
      return res.status(400).json({ message: 'Property is already booked for the selected dates.' });
    }

    // Calculate total price based on night count
    const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    const totalPrice = nights * listing.price;

    const booking = await Booking.create({
      listing: listingId,
      user: req.user.id,
      checkIn: start,
      checkOut: end,
      totalPrice,
      guests: guests || 1,
      status: 'Confirmed',
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate({
        path: 'listing',
        populate: { path: 'host', select: 'name avatar email' },
      })
      .populate('user', 'name email');

    res.status(201).json(populatedBooking);
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
});

// GET user trips / bookings (Protected)
router.get('/my-trips', authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({
        path: 'listing',
        populate: { path: 'host', select: 'name avatar email' },
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trips', error: error.message });
  }
});

// GET host reservations (Protected)
router.get('/host-reservations', authMiddleware, async (req, res) => {
  try {
    // Find all listings hosted by current user
    const hostListings = await Listing.find({ host: req.user.id }).select('_id');
    const listingIds = hostListings.map(l => l._id);

    const reservations = await Booking.find({ listing: { $in: listingIds } })
      .populate('listing')
      .populate('user', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching host reservations', error: error.message });
  }
});

// Cancel booking (Protected)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized. You can only cancel your own bookings.' });
    }

    booking.status = 'Cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling booking', error: error.message });
  }
});

module.exports = router;
