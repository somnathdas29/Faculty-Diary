import express from 'express';
import { getFacultyList, getFacultyById, updateFacultyStatus } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/faculty-list', protect, admin, getFacultyList);
router.route('/faculty/:id')
  .get(protect, admin, getFacultyById);
router.put('/faculty/:id/status', protect, admin, updateFacultyStatus);

export default router;
