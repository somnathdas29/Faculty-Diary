import express from 'express';
import { getEvents, addEvent, updateEvent, deleteEvent } from '../controllers/calendarController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/events', protect, getEvents);
router.post('/add', protect, addEvent);
router.route('/:id').put(protect, updateEvent).delete(protect, deleteEvent);

export default router;
