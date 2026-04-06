import ResearchProject from '../models/ResearchProject.js';

// @desc    Add a research project
// @route   POST /api/research/add
// @access  Private
export const addResearch = async (req, res) => {
  try {
    const project = new ResearchProject({
      facultyId: req.user._id,
      ...req.body
    });
    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all research projects for a faculty
// @route   GET /api/research/:facultyId
// @access  Private
export const getResearch = async (req, res) => {
  try {
    const projects = await ResearchProject.find({ facultyId: req.params.facultyId });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add/Update milestone
// @route   PUT /api/research/:id/milestone
// @access  Private
export const updateMilestone = async (req, res) => {
  try {
    const project = await ResearchProject.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    // Authorization check could be added
    
    // Add new milestone or update existing
    if(req.body.milestoneId) {
         const milestone = project.milestones.id(req.body.milestoneId);
         if(milestone) {
             milestone.title = req.body.title || milestone.title;
             milestone.date = req.body.date || milestone.date;
             milestone.completed = req.body.completed !== undefined ? req.body.completed : milestone.completed;
         }
    } else {
         project.milestones.push({
             title: req.body.title,
             date: req.body.date,
             completed: req.body.completed || false
         });
    }

    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project status
// @route   PUT /api/research/:id/status
// @access  Private
export const updateStatus = async (req, res) => {
    try {
        const project = await ResearchProject.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });
        
        project.status = req.body.status;
        await project.save();
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
