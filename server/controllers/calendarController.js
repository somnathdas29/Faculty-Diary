import CalendarEvent from '../models/CalendarEvent.js';

// @desc    Get all calendar events
// @route   GET /api/calendar/events
// @access  Private
export const getEvents = async (req, res) => {
  try {
    const events = await CalendarEvent.find({
      $or: [
        { isPersonal: false },
        { isPersonal: true, facultyId: req.user._id }
      ]
    });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a calendar event
// @route   POST /api/calendar/add
// @access  Private (Admin for college event, Faculty for personal event)
export const addEvent = async (req, res) => {
  try {
    const { isPersonal } = req.body;
    
    if (!isPersonal && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to add college events' });
    }

    const event = new CalendarEvent({
      ...req.body,
      createdBy: req.user._id,
      facultyId: isPersonal ? req.user._id : undefined
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a calendar event
// @route   PUT /api/calendar/:id
// @access  Private (Admin/Owner)
export const updateEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.isPersonal && event.facultyId.toString() !== req.user._id.toString()) {
       return res.status(403).json({ message: 'Not authorized' });
    } else if (!event.isPersonal && req.user.role !== 'admin') {
       return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(event, req.body);
    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a calendar event
// @route   DELETE /api/calendar/:id
// @access  Private (Admin/Owner)
export const deleteEvent = async (req, res) => {
  try {
    const event = await CalendarEvent.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.isPersonal && event.facultyId.toString() !== req.user._id.toString()) {
       return res.status(403).json({ message: 'Not authorized' });
    } else if (!event.isPersonal && req.user.role !== 'admin') {
       return res.status(403).json({ message: 'Not authorized' });
    }

    await event.deleteOne();
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
