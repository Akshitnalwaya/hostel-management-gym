const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const { protect, requireRole } = require('../middleware/auth');

// POST /api/applications
router.post('/', protect, requireRole('student'), async (req, res) => {
  try {
    const { hostel, roomNo, message } = req.body;
    if (!hostel) return res.status(400).json({ success: false, message: 'Hostel is required' });

    const pending = await Application.findOne({ student: req.user._id, status: 'pending' });
    if (pending) return res.status(400).json({ success: false, message: 'You already have a pending application' });

    const application = await Application.create({ student: req.user._id, hostel, roomNo, message });
    await application.populate('hostel', 'name type feePerYear');
    res.status(201).json({ success: true, data: application });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/applications/my
router.get('/my', protect, requireRole('student'), async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user._id })
      .populate('hostel', 'name type feePerYear')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/applications
router.get('/', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const filter = req.role === 'admin' ? {} : { hostel: req.user.hostel };
    const applications = await Application.find(filter)
      .populate('student', 'firstName lastName rollNo department yearOfStudy')
      .populate('hostel', 'name type')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/applications/:id
router.put('/:id', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id)
      .populate('student', 'firstName lastName rollNo')
      .populate('hostel', 'name');

    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });

    // Managers can only decide applications for their own hostel
    if (req.role === 'manager') {
      const managerHostel = req.user.hostel?._id?.toString() || req.user.hostel?.toString();
      if (application.hostel._id.toString() !== managerHostel) {
        return res.status(403).json({ success: false, message: 'Access denied: application belongs to a different hostel' });
      }
    }

    application.status = status;
    await application.save();

    res.json({ success: true, data: application });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
