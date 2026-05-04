const Transaction = require('../models/Transaction');
const DamageReport = require('../models/DamageReport');
const Equipment = require('../models/Equipment');
const User = require('../models/User');

const getDashboardStats = async (req, res) => {
  try {
    const equipmentDocs = await Equipment.find({});
    
    let totalUnits = 0;
    let availableUnits = 0;
    let damagedCount = 0;

    equipmentDocs.forEach(eq => {
      totalUnits += eq.totalQty;
      availableUnits += eq.availableQty;
      // count damaged specific items
      if (eq.items) {
          damagedCount += eq.items.filter(i => i.condition === 'damaged').length;
      }
    });

    const issuedUnits = totalUnits - availableUnits;
    const userCount = await User.countDocuments();

    const recentTransactions = await Transaction.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('studentId', 'name')
      .populate('equipmentId', 'name');

    const recentDamage = await DamageReport.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'name')
      .populate('equipmentId', 'name');

    res.json({
      totalEquipment: equipmentDocs.length, // total models
      totalUnits,
      availableUnits,
      issuedUnits,
      damagedCount,
      userCount,
      recentActivity: {
        transactions: recentTransactions,
        damageReports: recentDamage
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats
};
