const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Equipment = require('./models/Equipment');
const Transaction = require('./models/Transaction');
const DamageReport = require('./models/DamageReport');

const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('Database already seeded.');
      return;
    }

    console.log('Seeding demo data (with 50 students)...');

    const adminPassword = await bcrypt.hash('admin123', 12);
    const staffPassword = await bcrypt.hash('staff123', 12);
    const studentPassword = await bcrypt.hash('student123', 12);

    const initialUsers = [
      { name: 'Admin User', email: 'admin@school.edu', password: adminPassword, role: 'admin' },
      { name: 'Lab Staff', email: 'staff@school.edu', password: staffPassword, role: 'staff' },
      { name: 'John Student', email: 'john@student.edu', password: studentPassword, role: 'student' }
    ];

    // Generate 49 more students to reach 50
    for (let i = 2; i <= 50; i++) {
      initialUsers.push({
        name: `Student ${i}`,
        email: `student${i}@student.edu`,
        password: studentPassword,
        role: 'student'
      });
    }

    await User.insertMany(initialUsers);

    // Seed equipment with unique items
    const generateItems = (prefix, count) => {
      const items = [];
      for (let i = 1; i <= count; i++) {
        items.push({
          uniqueId: `${prefix}-${i.toString().padStart(3, '0')}`,
          condition: 'good',
          status: 'available'
        });
      }
      return items;
    };

    await Equipment.insertMany([
      { name: 'Oscilloscope', category: 'Electronics', description: 'Digital storage oscilloscope', items: generateItems('OSC', 5) },
      { name: 'Multimeter', category: 'Electronics', description: 'Digital multimeter', items: generateItems('MM', 15) },
      { name: 'Microscope', category: 'Biology', description: 'Binocular microscope', items: generateItems('MIC', 10) },
      { name: 'Beaker Set 250ml', category: 'Chemistry', description: 'Glass beaker set', items: generateItems('BKR', 50) },
      { name: 'MacOs', category: 'Electronics', description: 'Lab Mac Desktop', items: generateItems('MAC', 10) },
    ]);

    console.log('✅ Seed complete!');
  } catch (error) {
    console.error('❌ Error with data import', error);
  }
};

module.exports = seedData;
