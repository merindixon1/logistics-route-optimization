const Hub = require('../models/Hub');
const ErrorResponse = require('../utils/errorResponse');

exports.getHubs = async (req, res, next) => {
  try {
    const hubs = await Hub.find();
    res.status(200).json({ success: true, count: hubs.length, data: hubs });
  } catch (error) {
    next(error);
  }
};

exports.createHub = async (req, res, next) => {
  try {
    const hub = await Hub.create(req.body);
    res.status(201).json({ success: true, data: hub });
  } catch (error) {
    next(error);
  }
};
