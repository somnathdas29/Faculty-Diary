import express from 'express';
import { addRemark, getRemarks, getFilteredRemarks, updateRemark, deleteRemark } from '../controllers/remarkController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/add', protect, addRemark);
router.get('/filter', protect, getFilteredRemarks); // Must be before /:facultyId to avoid conflict
router.get('/:facultyId', protect, getRemarks);
router.route('/:id')
  .put(protect, updateRemark)
  .delete(protect, deleteRemark);

export default router;
