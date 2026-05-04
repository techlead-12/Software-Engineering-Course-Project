const mongoose = require('mongoose');

const damageReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment', required: true },
  itemUniqueId: { type: String, required: true }, // Add the specific physical unit
  description: { type: String, required: true },
  imageUrl: { type: String, default: null },
  status: { type: String, enum: ['pending', 'verified', 'resolved'], default: 'pending' },
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('DamageReport', damageReportSchema);
