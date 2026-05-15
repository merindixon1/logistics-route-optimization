const Route = require('../models/Route');
const ErrorResponse = require('../utils/errorResponse');

exports.getRoutes = async (req, res, next) => {
  try {
    const routes = await Route.find().populate('source destination', 'name locationCode');
    res.status(200).json({ success: true, count: routes.length, data: routes });
  } catch (error) {
    next(error);
  }
};

exports.createRoute = async (req, res, next) => {
  try {
    const route = await Route.create(req.body);
    res.status(201).json({ success: true, data: route });
  } catch (error) {
    next(error);
  }
};

exports.updateRouteStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { trafficCondition, isBlocked } = req.body;

    const route = await Route.findByIdAndUpdate(
      id,
      { trafficCondition, isBlocked },
      { new: true, runValidators: true }
    );

    if (!route) {
      return next(new ErrorResponse(`Route not found with id of ${id}`, 404));
    }

    res.status(200).json({ success: true, data: route });
  } catch (error) {
    next(error);
  }
};

// Question 4: Fastest Route Analytics
exports.getFastestRoutes = async (req, res, next) => {
  try {
    // This finds the top 5 single-hop routes with the fastest travel time
    // Taking traffic into account could be more complex, but here we just sort by travelTime
    // We only consider unblocked routes
    const routes = await Route.find({ isBlocked: false })
      .sort({ travelTime: 1 }) // Ascending order (fastest first)
      .limit(5)
      .populate('source destination', 'name locationCode');

    res.status(200).json({ success: true, count: routes.length, data: routes });
  } catch (error) {
    next(error);
  }
};
