import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import ConnectDB from './config/db.js';

import authRoutes from './routes/AuthRoutes.js';
import eventRoutes from './routes/EventRoutes.js';
import bookingRoutes from './routes/BookingRoutes.js';

dotenv.config();
ConnectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=> console.log(`Server running at port ${PORT}`));