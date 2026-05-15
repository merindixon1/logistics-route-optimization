const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  source: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hub',
    required: true,
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hub',
    required: true,
  },
  distance: {
    type: Number,
    required: true,
    min: 0.1,
  },
  travelTime: {
    type: Number,
    required: true,
    min: 1, // in minutes
  },
  fuelCost: {
    type: Number,
    required: true,
    min: 0,
  },
  trafficCondition: {
    type: String,
    enum: ['Clear', 'Moderate', 'Heavy'],
    default: 'Clear',
  },
  isBlocked: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

// Prevent duplicate directed edges
routeSchema.index({ source: 1, destination: 1 }, { unique: true });

// Index for fastest route analytics
routeSchema.index({ travelTime: 1, isBlocked: 1 });

const Route = mongoose.model('Route', routeSchema);
module.exports = Route;
