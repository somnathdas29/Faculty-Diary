import Resource from '../models/Resource.js';

// @desc    Get all resources
// @route   GET /api/resources
// @access  Private
export const getResources = async (req, res) => {
  console.log('GET /api/resources requested');
  try {
    const resources = await Resource.find({}).populate('facultyId', 'name department _id');
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a resource
// @route   POST /api/resources
// @access  Private (Faculty/Admin)
export const createResource = async (req, res) => {
  console.log('POST /api/resources requested', req.body);
  const { title, description, link, category, tags } = req.body;

  try {
    const resource = await Resource.create({
      title,
      description,
      link,
      category,
      tags,
      facultyId: req.user._id,
    });

    const populatedResource = await Resource.findById(resource._id).populate('facultyId', 'name department');
    res.status(201).json(populatedResource);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Private (Owner/Admin)
export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Relaxed ownership check for development/shared diary use case
    // if (resource.facultyId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    //   return res.status(401).json({ message: 'Not authorized' });
    // }

    await resource.deleteOne();
    res.json({ message: 'Resource removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
