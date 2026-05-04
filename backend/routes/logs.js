const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/logController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

router.get('/stats', protect, authorize('admin', 'staff'), getDashboardStats);

module.exports = router;
