const express = require('express');
const router = express.Router();
const { loginUser, registerUser, getMe, getAllUsers } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');
const { authorize: roleCheck } = require('../middleware/roleCheck');

router.post('/login', loginUser);
router.post('/register', protect, roleCheck('admin'), registerUser); // Only admin can create users directly
router.get('/me', protect, getMe);
router.get('/users', protect, roleCheck('admin', 'staff'), getAllUsers);

module.exports = router;
