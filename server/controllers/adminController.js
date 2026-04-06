import User from '../models/User.js';
import Remark from '../models/Remark.js';
import ResearchProject from '../models/ResearchProject.js';

// @desc    Get all faculty list
// @route   GET /api/admin/faculty-list
// @access  Private/Admin
export const getFacultyList = async (req, res) => {
  try {
    const faculty = await User.find({ role: 'faculty' }).select('-password');
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get faculty details (with stats)
// @route   GET /api/admin/faculty/:id
// @access  Private/Admin
export const getFacultyById = async (req, res) => {
  try {
    const faculty = await User.findById(req.params.id).select('-password');
    if (faculty) {
      const remarksCount = await Remark.countDocuments({ facultyId: req.params.id });
      const researchProjectsCount = await ResearchProject.countDocuments({ facultyId: req.params.id });
      
      res.json({
        ...faculty._doc,
        totalRemarks: remarksCount,
        totalResearchProjects: researchProjectsCount
      });
    } else {
      res.status(404).json({ message: 'Faculty not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update faculty status
// @route   PUT /api/admin/faculty/:id/status
// @access  Private/Admin
export const updateFacultyStatus = async (req, res) => {
  try {
    const faculty = await User.findById(req.params.id);
    if (faculty) {
      faculty.isActive = req.body.isActive !== undefined ? req.body.isActive : faculty.isActive;
      const updatedFaculty = await faculty.save();
      res.json({
        _id: updatedFaculty._id,
        name: updatedFaculty.name,
        isActive: updatedFaculty.isActive,
      });
    } else {
      res.status(404).json({ message: 'Faculty not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
