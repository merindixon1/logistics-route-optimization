const express = require('express');
const { getHubs, createHub } = require('../controllers/hubController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.route('/')
  .get(protect, getHubs)
  .post(protect, createHub);

module.exports = router;
