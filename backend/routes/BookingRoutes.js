import express from 'express';
import protect from '../middleware/authMiddleware.js';
import { cancelBooking, createBooking, getBookingById, getMyBooking } from '../controllers/BookingController.js';

const router = express.Router();

router.post('/', protect, createBooking);

router.get('/my-bookings', protect, getMyBooking);

router.get('/:id', protect, getBookingById);

router.delete('/:id/delete', protect, cancelBooking);

export default router;