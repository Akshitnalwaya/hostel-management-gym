const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const Manager = require('../models/Manager');
const { protect, requireRole } = require('../middleware/auth');

// GET /api/managers/profile
router.get('/profile', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const manager = await Manager.findById(req.user._id).select('-password').populate('hostel', 'name type');
    res.json({ success: true, data: manager });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/managers/rooms/allocated
router.get('/rooms/allocated', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const hostelId = req.user.hostel._id || req.user.hostel;
    const rooms = await Room.find({ hostel: hostelId, 'beds.isBooked': true })
      .populate('beds.student', 'firstName lastName rollNo department yearOfStudy')
      .sort({ floor: 1, roomNumber: 1 });
    res.json({ success: true, data: rooms });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/managers/rooms/empty
router.get('/rooms/empty', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const hostelId = req.user.hostel._id || req.user.hostel;
    const rooms = await Room.find({ hostel: hostelId, isFull: false })
      .populate('beds.student', 'firstName lastName rollNo')
      .sort({ floor: 1, roomNumber: 1 });
    res.json({ success: true, data: rooms });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/managers/rooms/unlock
router.post('/rooms/unlock', protect, requireRole('manager', 'admin'), async (req, res) => {
  try {
    const { roomId } = req.body;
    const room = await Room.findByIdAndUpdate(roomId, { isUnlocked: true }, { new: true });
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    res.json({ success: true, data: room, message: 'Room unlocked successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
