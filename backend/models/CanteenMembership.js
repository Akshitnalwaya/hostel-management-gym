const mongoose = require('mongoose');

const canteenMembershipSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    hostel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hostel', required: true },
    manager: { type: mongoose.Schema.Types.ObjectId, ref: 'Manager' },
    plan: {
      type: String,
      enum: ['monthly', 'quarterly', 'annual'],
      required: true,
    },
    mealType: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner', 'full-day'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'expired'],
      default: 'pending',
    },
    startDate: { type: Date },
    endDate: { type: Date },
    remarks: { type: String },
    decidedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Manager' },
    decidedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CanteenMembership', canteenMembershipSchema);
