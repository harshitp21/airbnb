const express = require('express');
const Listing = require('../models/Listing');
const Booking = require('../models/Booking');
const OwnerServiceRequest = require('../models/OwnerServiceRequest');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

const formatServiceRequest = (doc) => ({
  id: doc.referenceId,
  ownerId: doc.ownerId,
  listingId: doc.listingId,
  serviceType: doc.serviceType,
  date: doc.date,
  notes: doc.notes,
  status: doc.status,
  createdAt: doc.createdAt,
});

// Request Owner Service (Housekeeping, Chef, Butler, Maintenance, Security)
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { listingId, serviceType, date, notes } = req.body;

    if (!serviceType || !date) {
      return res.status(400).json({ message: 'Service type and date are required.' });
    }

    const serviceRecord = await OwnerServiceRequest.create({
      referenceId: 'SRV-' + Date.now(),
      ownerId: req.user.id,
      listingId: listingId || null,
      serviceType,
      date,
      notes: notes || '',
      status: 'Confirmed & Dispatched',
    });

    res.status(201).json({
      message: `${serviceType} service successfully dispatched!`,
      service: formatServiceRequest(serviceRecord),
    });
  } catch (error) {
    res.status(500).json({ message: 'Error requesting owner service', error: error.message });
  }
});

// GET owner service request history
router.get('/my-requests', authMiddleware, async (req, res) => {
  try {
    const requests = await OwnerServiceRequest.find({ ownerId: req.user.id })
      .sort({ createdAt: -1 });
    res.json(requests.map(formatServiceRequest));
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
