const asyncHandler = require('express-async-handler');
const Event = require('../models/Event');

// @desc    Fetch all events
// @route   GET /api/events
// @access  Public
const getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({});
  res.json(events);
});

// @desc    Fetch single event
// @route   GET /api/events/:id
// @access  Public
const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (event) {
    res.json(event);
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
});

// @desc    Create an event
// @route   POST /api/events
// @access  Private/Admin
const createEvent = asyncHandler(async (req, res) => {
  console.log('Create Event Body:', req.body);
  const { 
    title, description, date, location, category, status,
    eventType, price, seats, packagePrice, maxGuests, venueDetails 
  } = req.body;
  
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image');
  }

  const image = `uploads/${req.file.filename}`;

  const event = new Event({
    title,
    description,
    date,
    location,
    category,
    image,
    status,
    eventType,
    price: eventType === 'public' ? price : undefined,
    seats: eventType === 'public' ? seats : undefined,
    packagePrice: eventType === 'private' ? packagePrice : undefined,
    maxGuests: eventType === 'private' ? maxGuests : undefined,
    venueDetails: eventType === 'private' ? venueDetails : undefined,
  });

  const createdEvent = await event.save();
  res.status(201).json(createdEvent);
});

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private/Admin
const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (event) {
    await event.deleteOne();
    res.json({ message: 'Event removed' });
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
});

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private/Admin
const updateEvent = asyncHandler(async (req, res) => {
  const { 
    title, description, date, location, category, status,
    eventType, price, seats, packagePrice, maxGuests, venueDetails 
  } = req.body;
  
  const event = await Event.findById(req.params.id);

  if (event) {
    event.title = title || event.title;
    event.description = description || event.description;
    event.date = date || event.date;
    event.location = location || event.location;
    event.category = category || event.category;
    event.status = status || event.status;
    event.eventType = eventType || event.eventType;
    
    // Update conditional fields
    if (event.eventType === 'public') {
      event.price = price !== undefined ? price : event.price;
      event.seats = seats !== undefined ? seats : event.seats;
    } else {
      event.packagePrice = packagePrice !== undefined ? packagePrice : event.packagePrice;
      event.maxGuests = maxGuests !== undefined ? maxGuests : event.maxGuests;
      event.venueDetails = venueDetails || event.venueDetails;
    }

    if (req.file) {
      event.image = `uploads/${req.file.filename}`;
    }

    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
});

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  deleteEvent,
  updateEvent,
};
