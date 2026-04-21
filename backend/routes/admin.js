const express = require('express');
const router = express.Router();
const Manager = require('../models/Manager');
const Student = require('../models/Student');
const Hostel = require('../models/Hostel');
const Room = require('../models/Room');
const CanteenMembership = require('../models/CanteenMembership');
const GymMembership = require('../models/GymMembership');
const { protect, requireRole } = require('../middleware/auth');

// GET /api/admin/dashboard
router.get('/dashboard', protect, requireRole('admin'), async (req, res) => {
  try {
    const [totalStudents, totalManagers, totalHostels, totalRooms, allocatedRooms, pendingCanteen, pendingGym, pendingApplications] = await Promise.all([
      Student.countDocuments(),
      Manager.countDocuments({ isAdmin: false }),
      Hostel.countDocuments(),
      Room.countDocuments(),
      Room.countDocuments({ 'beds.isBooked': true }),
      CanteenMembership.countDocuments({ status: 'pending' }),
      GymMembership.countDocuments({ status: 'pending' }),
      require('../models/Application').countDocuments({ status: 'pending' }),
    ]);
    res.json({ success: true, data: { totalStudents, totalManagers, totalHostels, totalRooms, allocatedRooms, pendingCanteen, pendingGym, pendingApplications } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/managers
router.get('/managers', protect, requireRole('admin'), async (req, res) => {
  try {
    const managers = await Manager.find({ isAdmin: false }).populate('hostel', 'name type').sort({ createdAt: -1 });
    res.json({ success: true, data: managers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/managers
router.post('/managers', protect, requireRole('admin'), async (req, res) => {
  try {
    const { username, firstName, lastName, mobileNo, email, password, hostel } = req.body;
    if (!username || !firstName || !lastName || !mobileNo || !email || !password || !hostel) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const manager = await Manager.create({ username, firstName, lastName, mobileNo, email, password, hostel, isAdmin: false });
    res.status(201).json({ success: true, data: manager, message: 'Manager created successfully' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Username or email already exists' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/admin/managers/:id
router.delete('/managers/:id', protect, requireRole('admin'), async (req, res) => {
  try {
    await Manager.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Manager removed successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/students
router.get('/students', protect, requireRole('admin'), async (req, res) => {
  try {
    const students = await Student.find()
      .select('-password')
      .populate('hostel', 'name type')
      .populate('room', 'floor roomNumber')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/hostels
router.get('/hostels', protect, requireRole('admin'), async (req, res) => {
  try {
    const hostels = await Hostel.find().sort({ name: 1 });
    res.json({ success: true, data: hostels });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/hostels
router.post('/hostels', protect, requireRole('admin'), async (req, res) => {
  try {
    const { name, type, floors, roomsPerFloor, bedsPerRoom, feePerYear } = req.body;
    const hostel = await Hostel.create({ name, type, floors, roomsPerFloor, bedsPerRoom, feePerYear, totalRooms: floors * roomsPerFloor });

    const roomDocs = [];
    for (let f = 1; f <= floors; f++) {
      for (let r = 1; r <= roomsPerFloor; r++) {
        const beds = ['A', 'B', 'C'].slice(0, bedsPerRoom).map((label) => ({ bedLabel: label, isBooked: false, student: null }));
        roomDocs.push({ hostel: hostel._id, floor: f, roomNumber: r, type, totalBeds: bedsPerRoom, beds, isUnlocked: f === 1 && r === 1 });
      }
    }
    await Room.insertMany(roomDocs);

    res.status(201).json({ success: true, data: hostel, message: 'Hostel created with all rooms' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/memberships
router.get('/memberships', protect, requireRole('admin'), async (req, res) => {
  try {
    const [canteen, gym] = await Promise.all([
      CanteenMembership.find().populate('student', 'firstName lastName rollNo').populate('hostel', 'name').sort({ createdAt: -1 }),
      GymMembership.find().populate('student', 'firstName lastName rollNo').populate('hostel', 'name').sort({ createdAt: -1 }),
    ]);
    res.json({ success: true, data: { canteen, gym } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
