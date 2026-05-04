const asyncHandler = require('express-async-handler');
const Event = require('../models/Event');
const User = require('../models/User');
const Booking = require('../models/Booking');
const { Contact, Newsletter } = require('../models/Contact');

const getDashboardStats = asyncHandler(async (req, res) => {
  const eventsCount = await Event.countDocuments();
  const usersCount = await User.countDocuments();
  const contactsCount = await Contact.countDocuments();
  const subscribersCount = await Newsletter.countDocuments();
  
  const bookings = await Booking.find({ paymentStatus: 'paid' });
  const totalRevenue = bookings.reduce((acc, item) => acc + item.totalAmount, 0);

  res.json({
    events: eventsCount,
    users: usersCount,
    messages: contactsCount,
    subscribers: subscribersCount,
    revenue: totalRevenue
  });
});

module.exports = { getDashboardStats };
