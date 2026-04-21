const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const Student = require('../models/Student');
const Hostel = require('../models/Hostel');
const { sendBookingConfirmation } = require('../utils/email');
const { protect, requireRole } = require('../middleware/auth');

// GET /api/rooms/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('beds.student', 'firstName lastName rollNo department');
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    res.json({ success: true, data: room });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/rooms/:id/book
router.post('/:id/book', protect, requireRole('student'), async (req, res) => {
  try {
    const { bedLabel, parentEmail } = req.body;
    const student = req.user;

    if (student.room) {
      return res.status(400).json({ success: false, message: 'You already have a room assigned' });
    }

    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    if (!room.isUnlocked) return res.status(400).json({ success: false, message: 'Room is not available for booking' });

    const bed = room.beds.find((b) => b.bedLabel === bedLabel);
    if (!bed) return res.status(400).json({ success: false, message: 'Bed not found' });
    if (bed.isBooked) return res.status(400).json({ success: false, message: 'Bed is already booked' });

    bed.isBooked = true;
    bed.student = student._id;

    const allBooked = room.beds.every((b) => b.isBooked);
    if (allBooked) {
      room.isFull = true;
      // unlock next room on same floor
      const nextRoom = await Room.findOne({
        hostel: room.hostel,
        floor: room.floor,
        roomNumber: room.roomNumber + 1,
        isUnlocked: false,
      });
      if (nextRoom) {
        nextRoom.isUnlocked = true;
        await nextRoom.save();
      }
    }

    await room.save();

    await Student.findByIdAndUpdate(student._id, {
      hostel: room.hostel,
      room: room._id,
      bed: bedLabel,
    });

    await Hostel.findByIdAndUpdate(room.hostel, { $inc: { totalStudents: 1 } });

    if (parentEmail && process.env.EMAIL_ENABLED === 'true') {
      const hostel = await Hostel.findById(room.hostel);
      await sendBookingConfirmation(parentEmail, {
        studentName: `${student.firstName} ${student.lastName}`,
        hostelName: hostel.name,
        floor: room.floor,
        roomNumber: room.roomNumber,
        bed: bedLabel,
      });
    }

    res.json({ success: true, message: 'Bed booked successfully', data: { floor: room.floor, roomNumber: room.roomNumber, bed: bedLabel } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/rooms/:id/vacate
router.post('/:id/vacate', protect, async (req, res) => {
  try {
    const { bedLabel, studentId } = req.body;
    const targetStudentId = studentId || req.user._id;

    if (req.role === 'student' && targetStudentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });

    const bed = room.beds.find((b) => b.bedLabel === bedLabel && b.student?.toString() === targetStudentId.toString());
    if (!bed) return res.status(400).json({ success: false, message: 'Bed not found or not assigned to this student' });

    bed.isBooked = false;
    bed.student = null;
    room.isFull = false;
    await room.save();

    await Student.findByIdAndUpdate(targetStudentId, { $unset: { hostel: '', room: '', bed: '' } });
    await Hostel.findByIdAndUpdate(room.hostel, { $inc: { totalStudents: -1 } });

    res.json({ success: true, message: 'Bed vacated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
