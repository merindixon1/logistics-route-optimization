const express = require('express');
const { getOptimizedRoute, detectCycles } = require('../controllers/optimizationController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.get('/path', protect, getOptimizedRoute);
router.get('/detect-cycles', protect, detectCycles);

module.exports = router;
