import Schedule from '../models/Schedule.js';

// @desc    Get faculty schedule
// @route   GET /api/schedule/:facultyId
// @access  Private
export const getSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.find({ facultyId: req.params.facultyId });
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add schedule slot
// @route   POST /api/schedule/add
// @access  Private
export const addSchedule = async (req, res) => {
  try {
    const schedule = new Schedule({
      facultyId: req.user._id,
      ...req.body
    });
    const createdSchedule = await schedule.save();
    res.status(201).json(createdSchedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update schedule slot
// @route   PUT /api/schedule/:id
// @access  Private
export const updateSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id);
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    
    if (schedule.facultyId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    Object.assign(schedule, req.body);
    const updatedSchedule = await schedule.save();
    res.json(updatedSchedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete schedule slot
// @route   DELETE /api/schedule/:id
// @access  Private
export const deleteSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id);
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    
    if (schedule.facultyId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await schedule.deleteOne();
    res.json({ message: 'Schedule removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
