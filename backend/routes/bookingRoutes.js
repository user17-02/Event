const express = require('express');
const router = express.Router();
const { 
  bookEvent, 
  getMyBookings, 
  getAllBookings,
  deleteBooking
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, bookEvent)
  .get(protect, admin, getAllBookings);

router.route('/:id')
  .delete(protect, admin, deleteBooking);

router.route('/mybookings')
  .get(protect, getMyBookings);

module.exports = router;
