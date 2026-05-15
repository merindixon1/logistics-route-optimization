const mongoose = require('mongoose');

const hubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  locationCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
}, { timestamps: true });

const Hub = mongoose.model('Hub', hubSchema);
module.exports = Hub;
