import express from 'express';
import { addResearch, getResearch, updateMilestone, updateStatus } from '../controllers/researchController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/add', protect, addResearch);
router.put('/:id/milestone', protect, updateMilestone);
router.put('/:id/status', protect, updateStatus);
router.get('/:facultyId', protect, getResearch);

export default router;
