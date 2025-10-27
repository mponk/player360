require('dotenv').config(); // baca env dari Replit Secrets
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// routes
const healthRoute = require('./routes/health');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// register routes
app.use('/', healthRoute);

// fallback kalau route ga ketemu
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Player360 API running on port ${PORT}`);
});