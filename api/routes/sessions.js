const express = require('express');
const router = express.Router();

const DailySession = require('../models/DailySession');
const { authRequired } = require('../middleware/authMiddleware');

// CREATE daily session log
// POST /sessions/daily
//
// body contoh:
// {
//   "playerId": "PLAYER_MONGO_ID",
//   "date": "2025-10-27",
//   "attendance": "on-time",
//   "drills": [
//     {
//       "name": "First touch under pressure",
//       "focus": "technique",
//       "score": 7,
//       "coachNote": "Masih panik saat ditekan",
//       "videoUrl": "https://youtu.be/abc123"
//     },
//     {
//       "name": "Sprint repeat 5x20m",
//       "focus": "physical",
//       "score": 8,
//       "coachNote": "Explosive power bagus",
//       "videoUrl": ""
//     }
//   ],
//   "injuryFlag": true,
//   "injuryNote": "ankle kanan agak sakit"
// }
router.post('/sessions/daily', authRequired(['coach', 'admin']), async (req, res) => {
  try {
    const {
      playerId,
      date,
      attendance,
      drills,
      injuryFlag,
      injuryNote
    } = req.body;

    if (!playerId || !date || !attendance) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const session = await DailySession.create({
      playerId,
      date,
      attendance,
      drills: drills || [],
      injuryFlag: injuryFlag || false,
      injuryNote: injuryNote || ""
    });

    res.json(session);
  } catch (err) {
    console.error('create daily session error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET daily sessions for a player on a specific date
// GET /sessions/daily?playerId=...&date=YYYY-MM-DD
router.get('/sessions/daily', authRequired(['coach', 'admin']), async (req, res) => {
  try {
    const { playerId, date } = req.query;
    if (!playerId || !date) {
      return res.status(400).json({ error: 'playerId and date are required' });
    }

    const sessions = await DailySession.find({
      playerId,
      date
    }).sort({ createdAt: -1 });

    res.json(sessions);
  } catch (err) {
    console.error('get daily session error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
