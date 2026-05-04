const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');
const Event = require('../models/Event');

// @desc    Create new booking with dummy payment
// @route   POST /api/bookings
// @access  Private
const bookEvent = asyncHandler(async (req, res) => {
  const { eventId, numberOfTickets, guestCount, paymentInfo } = req.body;

  const event = await Event.findById(eventId);

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  let totalAmount = 0;
  let bookingType = '';

  // 1. Logic based on Event Type
  if (event.eventType === 'public') {
    if (!numberOfTickets || numberOfTickets < 1) {
      res.status(400);
      throw new Error('Number of tickets is required for public events');
    }
    if (event.seats < numberOfTickets) {
      res.status(400);
      throw new Error('Not enough seats available');
    }
    totalAmount = event.price * numberOfTickets;
    bookingType = 'ticket';
  } else {
    // Private Event Logic
    totalAmount = event.packagePrice;
    bookingType = 'package';
    // We assume the user booking a private event is booking the whole package
  }

  // 2. Dummy Payment Processing
  if (!paymentInfo || paymentInfo.status !== 'success') {
    res.status(400);
    throw new Error('Payment failed or was not initiated');
  }

  const paymentResult = {
    id: 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    status: 'COMPLETED',
    update_time: new Date().toISOString(),
    email_address: req.user.email
  };

  // 3. Create Booking
  const booking = await Booking.create({
    user: req.user._id,
    event: eventId,
    eventTitle: event.title,
    bookingType,
    numberOfTickets: event.eventType === 'public' ? numberOfTickets : 0,
    guestCount: event.eventType === 'private' ? (guestCount || event.maxGuests) : 0,
    totalAmount,
    paymentStatus: 'paid',
    paymentResult
  });

  // 4. Update seats only for public events
  if (event.eventType === 'public') {
    event.seats -= numberOfTickets;
    await event.save();
  }

  res.status(201).json(booking);
});

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('event', 'title date location image');
  
  res.json(bookings);
});

// @desc    Get all bookings for Admin
// @route   GET /api/bookings
// @access  Private/Admin
const getAllBookings = asyncHandler(async (req, res) => {
  const { event, status } = req.query;
  const filter = {};

  if (event) filter.eventTitle = new RegExp(event, 'i');
  if (status) filter.paymentStatus = status;

  const bookings = await Booking.find(filter)
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(bookings);
});

// @desc    Delete a booking
// @route   DELETE /api/bookings/:id
// @access  Private/Admin
const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (booking) {
    await booking.deleteOne();
    res.json({ message: 'Booking removed' });
  } else {
    res.status(404);
    throw new Error('Booking not found');
  }
});

module.exports = {
  bookEvent,
  getMyBookings,
  getAllBookings,
  deleteBooking
};
