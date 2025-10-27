require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const healthRoute = require('./routes/health');
const authRoute = require('./routes/auth');
const playersRoute = require('./routes/players');
const sessionsRoute = require('./routes/sessions');
const reviewsRoute = require('./routes/reviews');
const wellnessRoute = require('./routes/wellness');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/', healthRoute);
app.use('/', authRoute);
app.use('/', playersRoute);
app.use('/', sessionsRoute);
app.use('/', reviewsRoute);
app.use('/', wellnessRoute);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎉 Player360 API running on port ${PORT}`);
});
