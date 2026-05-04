const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { submitDamageReport, getAllDamageReports, getMyDamageReports, updateDamageReportStatus } = require('../controllers/damageController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });

router.post('/', protect, upload.single('image'), submitDamageReport);
router.get('/', protect, authorize('admin', 'staff'), getAllDamageReports);
router.get('/myreports', protect, getMyDamageReports);
router.put('/:id', protect, authorize('admin', 'staff'), updateDamageReportStatus);

module.exports = router;
