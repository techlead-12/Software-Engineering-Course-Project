const express = require('express');
const router = express.Router();
const { getEquipment, getEquipmentById, addEquipment, updateEquipment, deleteEquipment } = require('../controllers/equipmentController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

router.route('/')
  .get(protect, getEquipment)
  .post(protect, authorize('admin', 'staff'), addEquipment);

router.route('/:id')
  .get(protect, getEquipmentById)
  .put(protect, authorize('admin', 'staff'), updateEquipment)
  .delete(protect, authorize('admin'), deleteEquipment);

module.exports = router;
