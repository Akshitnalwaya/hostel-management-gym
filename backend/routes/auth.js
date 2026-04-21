const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Manager = require('../models/Manager');
const { signToken } = require('../middleware/auth');

// POST /api/auth/student/register
router.post('/student/register', async (req, res) => {
  try {
    const { rollNo, firstName, lastName, mobileNo, department, yearOfStudy, password } = req.body;

    if (!rollNo || !firstName || !lastName || !mobileNo || !department || !yearOfStudy || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    if (!/(?=.*[a-zA-Z])(?=.*\d).{6,}/.test(password)) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters and contain letters and numbers' });
    }

    const existing = await Student.findOne({ rollNo: rollNo.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Roll number already registered' });
    }

    const student = await Student.create({ rollNo: rollNo.toLowerCase(), firstName, lastName, mobileNo, department, yearOfStudy, password });
    const token = signToken(student._id, 'student');

    res.status(201).json({
      success: true,
      token,
      user: { id: student._id, rollNo: student.rollNo, firstName: student.firstName, lastName: student.lastName, department: student.department, yearOfStudy: student.yearOfStudy },
      role: 'student',
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Roll number already registered' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/student/login
router.post('/student/login', async (req, res) => {
  try {
    const { rollNo, password } = req.body;
    if (!rollNo || !password) {
      return res.status(400).json({ success: false, message: 'Roll number and password are required' });
    }

    const student = await Student.findOne({ rollNo: rollNo.toLowerCase() });
    if (!student || !(await student.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = signToken(student._id, 'student');
    res.json({
      success: true,
      token,
      user: { id: student._id, rollNo: student.rollNo, firstName: student.firstName, lastName: student.lastName, department: student.department, yearOfStudy: student.yearOfStudy, hostel: student.hostel, room: student.room, bed: student.bed },
      role: 'student',
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/manager/login
router.post('/manager/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const manager = await Manager.findOne({ username }).populate('hostel', 'name type');
    if (!manager || !(await manager.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const role = manager.isAdmin ? 'admin' : 'manager';
    const token = signToken(manager._id, role);

    res.json({
      success: true,
      token,
      user: { id: manager._id, username: manager.username, firstName: manager.firstName, lastName: manager.lastName, email: manager.email, hostel: manager.hostel, isAdmin: manager.isAdmin },
      role,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
