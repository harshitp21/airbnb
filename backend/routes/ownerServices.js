const express = require('express');
const Listing = require('../models/Listing');
const Booking = require('../models/Booking');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Mock store for owner service dispatch requests
const ownerServiceRequests = [];

// Request Owner Service (Housekeeping, Chef, Butler, Maintenance, Security)
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { listingId, serviceType, date, notes } = req.body;

    if (!serviceType || !date) {
      return res.status(400).json({ message: 'Service type and date are required.' });
    }

    const serviceRecord = {
      id: 'SRV-' + Date.now(),
      ownerId: req.user.id,
      listingId: listingId || null,
      serviceType, // 'Private Chef', 'Butler Service', 'Housekeeping & Deep Clean', 'Pool Maintenance', 'Security Guard', 'Chauffeur'
      date,
      notes: notes || '',
      status: 'Confirmed & Dispatched',
      createdAt: new Date(),
    };

    ownerServiceRequests.push(serviceRecord);

    res.status(201).json({
      message: `${serviceType} service successfully dispatched!`,
      service: serviceRecord,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error requesting owner service', error: error.message });
  }
});

// GET owner service request history
router.get('/my-requests', authMiddleware, async (req, res) => {
  try {
    const requests = ownerServiceRequests.filter((r) => r.ownerId === req.user.id);
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching service requests', error: error.message });
  }
});

// GET Mansion Owner Financial Analytics
router.get('/analytics', authMiddleware, async (req, res) => {
  try {
    const hostListings = await Listing.find({ host: req.user.id });
    const listingIds = hostListings.map((l) => l._id);

    const bookings = await Booking.find({
      listing: { $in: listingIds },
      status: 'Confirmed',
    }).populate('listing');

    const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    const totalBookings = bookings.length;
    const activeMansions = hostListings.filter((l) => l.isMansion || l.price >= 400).length;
    const totalGuests = bookings.reduce((sum, b) => sum + (b.guests || 1), 0);

    const occupancyRate = hostListings.length > 0 ? Math.min(94, 65 + totalBookings * 5) : 0;
    const avgNightlyRate = hostListings.length > 0
      ? Math.round(hostListings.reduce((sum, l) => sum + l.price, 0) / hostListings.length)
      : 0;

    res.json({
      totalRevenue,
      totalBookings,
      activeMansions,
      totalGuests,
      occupancyRate,
      avgNightlyRate,
      recentBookings: bookings.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({ message: 'Error calculating analytics', error: error.message });
  }
});

module.exports = router;
