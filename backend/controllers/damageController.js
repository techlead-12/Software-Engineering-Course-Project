const DamageReport = require('../models/DamageReport');
const Equipment = require('../models/Equipment');

const submitDamageReport = async (req, res) => {
  const { equipmentId, itemUniqueId, description } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const equipment = await Equipment.findById(equipmentId);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    const report = await DamageReport.create({
      userId: req.user._id,
      equipmentId,
      itemUniqueId,
      description,
      imageUrl
    });

    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllDamageReports = async (req, res) => {
  try {
    const reports = await DamageReport.find({})
      .populate('userId', 'name email')
      .populate('equipmentId', 'name')
      .populate('verifiedBy', 'name');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyDamageReports = async (req, res) => {
  try {
    const reports = await DamageReport.find({ userId: req.user._id })
      .populate('equipmentId', 'name');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateDamageReportStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const report = await DamageReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    report.status = status || report.status;
    if (status === 'verified' || status === 'resolved') {
      report.verifiedBy = req.user._id;
    }

    const updatedReport = await report.save();

    // If report is verified, mark specific unique item as damaged
    if (status === 'verified') {
        const equipment = await Equipment.findById(report.equipmentId);
        if (equipment) {
            const item = equipment.items.find(i => i.uniqueId === report.itemUniqueId);
            if (item) {
                item.condition = 'damaged';
                item.status = 'maintenance';
                await equipment.save();
            }
        }
    }

    res.json(updatedReport);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitDamageReport,
  getAllDamageReports,
  getMyDamageReports,
  updateDamageReportStatus
};
