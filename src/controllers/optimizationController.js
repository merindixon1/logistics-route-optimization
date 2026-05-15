const graphService = require('../services/graphService');
const ErrorResponse = require('../utils/errorResponse');

// Question 1 & 2: Route Optimization and Dynamic Recalculation
exports.getOptimizedRoute = async (req, res, next) => {
  try {
    const { sourceId, destinationId } = req.query;

    if (!sourceId || !destinationId) {
      return next(new ErrorResponse('Please provide both sourceId and destinationId', 400));
    }

    const result = await graphService.getOptimalRoute(sourceId, destinationId);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// Question 3: Circular Route Detection
exports.detectCycles = async (req, res, next) => {
  try {
    const cycles = await graphService.detectCycles();

    res.status(200).json({
      success: true,
      cyclesFound: cycles.length,
      data: cycles
    });
  } catch (error) {
    next(error);
  }
};
