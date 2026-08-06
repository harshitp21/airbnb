const mongoose = require('mongoose');

const ownerServiceRequestSchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing',
      default: null,
    },
    serviceType: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      default: 'Confirmed & Dispatched',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('OwnerServiceRequest', ownerServiceRequestSchema);
