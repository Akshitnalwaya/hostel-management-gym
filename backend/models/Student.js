const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      match: [/^\d{2}etc(cs|it|ec|ee|me|ce|ch|ae|bt)\d{3}$/i, 'Invalid roll number format. Example: 22etccs012'],
    },
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      match: [/^[A-Z][a-zA-Z]*$/, 'First name must start with a capital letter'],
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      match: [/^[A-Z][a-zA-Z]*$/, 'Last name must start with a capital letter'],
    },
    mobileNo: {
      type: String,
      required: [true, 'Mobile number is required'],
      match: [/^[6-9]\d{9}$/, 'Invalid mobile number'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['CSE', 'IT', 'ECE', 'EEE', 'ME', 'CE', 'CHE', 'AE', 'BT'],
    },
    yearOfStudy: {
      type: String,
      required: [true, 'Year of study is required'],
      enum: ['2021', '2022', '2023', '2024', '2025', '2026'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
    hostel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hostel' },
    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },
    bed: { type: String, enum: ['A', 'B', 'C'] },
  },
  { timestamps: true }
);

studentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

studentSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Student', studentSchema);
