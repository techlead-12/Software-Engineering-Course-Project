const express = require('express');
const router = express.Router();
const { issueEquipment, returnEquipment, getAllTransactions, getStudentTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

router.post('/issue', protect, authorize('staff', 'admin'), issueEquipment);
router.post('/return', protect, authorize('staff', 'admin'), returnEquipment);
router.get('/', protect, authorize('admin', 'staff'), getAllTransactions);
router.get('/student/:id', protect, getStudentTransactions);

module.exports = router;
