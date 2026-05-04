const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], default: 'upcoming' },
  
  // Distinguishing Field
  eventType: { 
    type: String, 
    enum: ['public', 'private'], 
    required: true,
    default: 'public'
  },

  // Public Event Fields
  price: { type: Number }, // Price per ticket
  seats: { type: Number }, // Available seats

  // Private Event Fields
  packagePrice: { type: Number },
  maxGuests: { type: Number },
  venueDetails: { type: String }

}, { timestamps: true });

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;
