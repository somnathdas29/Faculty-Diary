import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';

dotenv.config();

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors({
  origin: true, // Allow any local network IP for mobile testing
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import scheduleRoutes from './routes/scheduleRoutes.js';
import remarkRoutes from './routes/remarkRoutes.js';
import researchRoutes from './routes/researchRoutes.js';
import calendarRoutes from './routes/calendarRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import resourceRoutes from './routes/resourceRoutes.js';

// Basic Route
app.get('/', (req, res) => {
  res.send('Faculty Diary API is running...');
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/faculty', userRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/remarks', remarkRoutes);
app.use('/api/research', researchRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/resources', resourceRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
