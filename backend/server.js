const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ================= MIDDLEWARE =================

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());

app.use(express.json());

// ================= REQUEST LOGGER =================

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

// ================= ROUTES IMPORT =================

const authRoutes = require('./routes/authRoutes');
const timetableRoutes = require('./routes/timetableRoutes');
const workDiaryRoutes = require('./routes/workDiaryRoutes');
const leaveRoutes = require('./routes/leaveRoutes');
const hodRoutes = require('./routes/hodRoutes');
const profileRoutes = require('./routes/profileRoutes');
const principalRoutes = require('./routes/principalRoutes');

// ================= ROUTES USE =================

app.use('/api/auth', authRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/workdiary', workDiaryRoutes);
app.use('/api/leave', leaveRoutes);
app.use('/api/principal', principalRoutes);
app.use('/api/hod', hodRoutes);
app.use('/api/profile', profileRoutes);

// ================= TEST ROUTES =================

app.get('/', (req, res) => {
    res.send("Server running successfully 🚀");
});

app.get('/hello', (req, res) => {
    res.send("Hello API 🚀");
});

// ================= 404 HANDLER =================

app.use((req, res) => {
    console.log("404 Route:", req.method, req.originalUrl);
    res.status(404).json({
        message: "Route Not Found"
    });
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});