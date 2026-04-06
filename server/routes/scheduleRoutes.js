import express from 'express';
import { getSchedule, addSchedule, updateSchedule, deleteSchedule } from '../controllers/scheduleController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/add').post(protect, addSchedule);
router.route('/:id').put(protect, updateSchedule).delete(protect, deleteSchedule);
router.route('/:facultyId').get(protect, getSchedule);

export default router;
