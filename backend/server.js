const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');
const seedData = require('./seed');

const app = express();

const startServer = async () => {
  await connectDB();
  await seedData();
  
  app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/equipment', require('./routes/equipment'));
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/damage', require('./routes/damage'));
app.use('/api/logs', require('./routes/logs'));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
};

startServer();
