const express = require('express');
const { getRoutes, createRoute, updateRouteStatus, getFastestRoutes } = require('../controllers/routeController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { routeSchema, updateRouteStatusSchema } = require('../utils/validators');

const router = express.Router();

router.get('/analytics/fastest', protect, getFastestRoutes);

router.route('/')
  .get(protect, getRoutes)
  .post(protect, validate(routeSchema), createRoute);

router.route('/:id/status')
  .put(protect, validate(updateRouteStatusSchema), updateRouteStatus);

module.exports = router;
