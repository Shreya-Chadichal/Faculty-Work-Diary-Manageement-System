const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());

// ================= ROUTES =================

const authRoutes = require('./routes/authRoutes');
const timetableRoutes = require('./routes/timetableRoutes');
const workDiaryRoutes = require('./routes/workDiaryRoutes');
const leaveRoutes = require('./routes/leaveRoutes');
const hodRoutes = require('./routes/hodRoutes');
const profileRoutes = require('./routes/profileRoutes');
const principalRoutes = require('./routes/principalRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/workdiary', workDiaryRoutes);
app.use('/api/leave', leaveRoutes);
app.use('/api/principal', principalRoutes);
app.use('/api/hod', hodRoutes);
app.use('/api/profile', profileRoutes);

// ================= TEST =================

app.get('/', (req, res) => {
    res.send("Server running successfully 🚀");
});

app.get('/hello', (req, res) => {
    res.send("Hello");
});

// ================= PORT =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} 🚀`);
});