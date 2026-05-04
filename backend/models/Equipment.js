const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  items: [{
    uniqueId: { type: String, required: true, unique: true }, // e.g., MAC-1
    condition: { type: String, enum: ['good', 'fair', 'damaged'], default: 'good' },
    status: { type: String, enum: ['available', 'issued', 'maintenance'], default: 'available' }
  }]
}, { timestamps: true });

// Virtuals to calculate total and available easily
equipmentSchema.virtual('totalQty').get(function() {
  return this.items ? this.items.length : 0;
});

equipmentSchema.virtual('availableQty').get(function() {
  return this.items ? this.items.filter(item => item.status === 'available').length : 0;
});

// Ensure virtuals are included in toJSON
equipmentSchema.set('toJSON', { virtuals: true });
equipmentSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Equipment', equipmentSchema);
