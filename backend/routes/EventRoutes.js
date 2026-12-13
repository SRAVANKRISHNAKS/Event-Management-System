import express from 'express';
import protect from '../middleware/authMiddleware.js';
import { createEvent, deleteEvent, getEventById, getEvents, updateEvent } from '../controllers/EventController.js';

const router = express.Router();

router.post('/', protect, createEvent);

router.get('/', protect, getEvents);

router.get('/:id', protect, getEventById);

router.put('/:id', protect, updateEvent);

router.delete('/:id', protect, deleteEvent);

export default router;