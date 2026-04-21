const express = require('express');
const router = express.Router();
const CanteenMembership = require('../models/CanteenMembership');
const Manager = require('../models/Manager');
const { protect, requireRole } = require('../middleware/auth');

const PLAN_DURATION = { monthly: 30, quarterly: 90, annual: 365 };

// POST /api/canteen — student applies
router.post('/', protect, requireRole('student'), async (req, res) => {
  try {
    const { plan, mealType } = req.body;
    if (!plan || !mealType) return res.status(400).json({ success: false, message: 'Plan and meal type are required' });

    if (!req.user.hostel) {
      return res.status(400).json({ success: false, message: 'You must be allocated a hostel before applying' });
    }

    const existing = await CanteenMembership.findOne({ student: req.user._id, status: 'pending' });
    if (existing) return res.status(400).json({ success: false, message: 'You already have a pending canteen membership request' });

    // find manager for hostel
    let manager = await Manager.findOne({ hostel: req.user.hostel, isAdmin: false });
    if (!manager) manager = await Manager.findOne({ isAdmin: true });

    const membership = await CanteenMembership.create({
      student: req.user._id,
      hostel: req.user.hostel,
      manager: manager?._id,
      plan,
      mealType,
    });

    res.status(201).json({ success: true, data: membership });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/canteen/my — student views own memberships
router.get('/my', protect, requireRole('student'), async (req, res) => {
  try {
    const memberships = await CanteenMembership.find({ student: req.user._id })
      .populate('hostel', 'name')
      .populate('decidedBy', 'firstName lastName username')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: memberships });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/canteen — manager/admin views memberships
router.get('/', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const filter = req.role === 'admin' ? {} : { hostel: req.user.hostel };
    const memberships = await CanteenMembership.find(filter)
      .populate('student', 'firstName lastName rollNo department')
      .populate('hostel', 'name')
      .populate('decidedBy', 'firstName lastName')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: memberships });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/canteen/:id — manager/admin approves or rejects
router.put('/:id', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const { status, remarks } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const update = { status, remarks, decidedBy: req.user._id, decidedAt: new Date() };

    if (status === 'approved') {
      const membership = await CanteenMembership.findById(req.params.id);
      if (!membership) return res.status(404).json({ success: false, message: 'Membership not found' });
      const start = new Date();
      const end = new Date();
      end.setDate(end.getDate() + PLAN_DURATION[membership.plan]);
      update.startDate = start;
      update.endDate = end;
    }

    const membership = await CanteenMembership.findByIdAndUpdate(req.params.id, update, { new: true })
      .populate('student', 'firstName lastName rollNo')
      .populate('hostel', 'name');

    if (!membership) return res.status(404).json({ success: false, message: 'Membership not found' });
    res.json({ success: true, data: membership });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
