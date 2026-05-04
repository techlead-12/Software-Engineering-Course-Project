const Equipment = require('../models/Equipment');

const getEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find({});
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEquipmentById = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);
    if (equipment) {
      res.json(equipment);
    } else {
      res.status(404).json({ message: 'Equipment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addEquipment = async (req, res) => {
  const { name, prefix, category, quantity, condition, description } = req.body;

  try {
    // Generate unique items based on prefix and quantity
    const items = [];
    for (let i = 1; i <= quantity; i++) {
      items.push({
        uniqueId: `${prefix}-${i.toString().padStart(3, '0')}`,
        condition: condition || 'good',
        status: 'available'
      });
    }

    const equipment = await Equipment.create({
      name,
      category,
      items,
      description
    });

    res.status(201).json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateEquipment = async (req, res) => {
  const { name, category, description } = req.body;

  try {
    const equipment = await Equipment.findById(req.params.id);

    if (equipment) {
      equipment.name = name || equipment.name;
      equipment.category = category || equipment.category;
      equipment.description = description || equipment.description;

      const updatedEquipment = await equipment.save();
      res.json(updatedEquipment);
    } else {
      res.status(404).json({ message: 'Equipment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);

    if (equipment) {
      await Equipment.deleteOne({ _id: req.params.id });
      res.json({ message: 'Equipment removed' });
    } else {
      res.status(404).json({ message: 'Equipment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEquipment,
  getEquipmentById,
  addEquipment,
  updateEquipment,
  deleteEquipment,
};
