const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const sendBookingConfirmation = async (to, { studentName, hostelName, floor, roomNumber, bed }) => {
  await transporter.sendMail({
    from: `"Hostel Nexus" <${process.env.SMTP_USER}>`,
    to,
    subject: 'Room Booking Confirmation — Hostel Nexus',
    html: `
      <h2>Room Booking Confirmed</h2>
      <p>Dear Parent/Guardian,</p>
      <p>This is to inform you that <strong>${studentName}</strong> has successfully booked a room in the hostel.</p>
      <table>
        <tr><td><strong>Hostel:</strong></td><td>${hostelName}</td></tr>
        <tr><td><strong>Floor:</strong></td><td>${floor}</td></tr>
        <tr><td><strong>Room Number:</strong></td><td>${roomNumber}</td></tr>
        <tr><td><strong>Bed:</strong></td><td>${bed}</td></tr>
      </table>
      <p>Regards,<br/>Hostel Nexus Management</p>
    `,
  });
};

module.exports = { sendBookingConfirmation };
