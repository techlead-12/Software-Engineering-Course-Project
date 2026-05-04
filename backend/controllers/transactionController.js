const Transaction = require('../models/Transaction');
const Equipment = require('../models/Equipment');

const issueEquipment = async (req, res) => {
  const { studentId, equipmentId, itemUniqueId, expectedReturn, notes } = req.body;

  try {
    const equipment = await Equipment.findById(equipmentId);

    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    // Find the specific item to issue
    const item = equipment.items.find(i => i.uniqueId === itemUniqueId);
    if (!item) {
      return res.status(404).json({ message: 'Specific item not found in this equipment group' });
    }

    if (item.status !== 'available') {
      return res.status(400).json({ message: 'This specific item is not available' });
    }

    const transaction = await Transaction.create({
      studentId,
      equipmentId,
      itemUniqueId,
      expectedReturn,
      issuedBy: req.user._id,
      notes
    });

    // Update item status
    item.status = 'issued';
    await equipment.save();

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const returnEquipment = async (req, res) => {
  const { transactionId } = req.body;

  try {
    const transaction = await Transaction.findById(transactionId).populate('equipmentId');

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.status === 'returned') {
      return res.status(400).json({ message: 'Equipment already returned' });
    }

    transaction.status = 'returned';
    transaction.returnDate = Date.now();
    await transaction.save();

    const equipment = await Equipment.findById(transaction.equipmentId._id);
    if (equipment) {
      const item = equipment.items.find(i => i.uniqueId === transaction.itemUniqueId);
      if (item) {
        item.status = 'available';
        await equipment.save();
      }
    }

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({})
      .populate('studentId', 'name email')
      .populate('equipmentId', 'name')
      .populate('issuedBy', 'name');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentTransactions = async (req, res) => {
  try {
    const studentId = req.user.role === 'student' ? req.user._id : req.params.id;

    const transactions = await Transaction.find({ studentId })
      .populate('equipmentId', 'name');
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  issueEquipment,
  returnEquipment,
  getAllTransactions,
  getStudentTransactions
};
