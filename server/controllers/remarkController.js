import Remark from '../models/Remark.js';

// @desc    Add a remark to a schedule
// @route   POST /api/remarks/add
// @access  Private
export const addRemark = async (req, res) => {
  try {
    const remark = new Remark({
      facultyId: req.user._id,
      ...req.body
    });
    const createdRemark = await remark.save();
    res.status(201).json(createdRemark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all remarks for a faculty
// @route   GET /api/remarks/:facultyId
// @access  Private
export const getRemarks = async (req, res) => {
  try {
    const remarks = await Remark.find({ facultyId: req.params.facultyId }).populate('scheduleId', 'subject classSection roomNo');
    res.json(remarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get filtered remarks
// @route   GET /api/remarks/filter
// @access  Private
export const getFilteredRemarks = async (req, res) => {
  try {
    const { subject, date, facultyId } = req.query;
    let query = { facultyId: facultyId || req.user._id };

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      query.date = { $gte: startOfDay, $lte: endOfDay };
    }

    let remarks = await Remark.find(query).populate('scheduleId');

    if (subject) {
      remarks = remarks.filter(r => r.scheduleId && r.scheduleId.subject.toLowerCase().includes(subject.toLowerCase()));
    }

    res.json(remarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a remark
// @route   PUT /api/remarks/:id
// @access  Private
export const updateRemark = async (req, res) => {
  try {
    const remark = await Remark.findById(req.params.id);
    if (!remark) {
      return res.status(404).json({ message: 'Remark not found' });
    }
    
    // Check ownership
    if (remark.facultyId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedRemark = await Remark.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(updatedRemark);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a remark
// @route   DELETE /api/remarks/:id
// @access  Private
export const deleteRemark = async (req, res) => {
  try {
    const remark = await Remark.findById(req.params.id);
    if (!remark) {
      return res.status(404).json({ message: 'Remark not found' });
    }

    // Check ownership
    if (remark.facultyId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await remark.deleteOne();
    res.json({ message: 'Remark removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
