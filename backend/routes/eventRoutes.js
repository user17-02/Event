const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEventById,
  createEvent,
  deleteEvent,
  updateEvent,
} = require('../controllers/eventController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getEvents).post(protect, admin, upload.single('image'), createEvent);
router
  .route('/:id')
  .get(getEventById)
  .delete(protect, admin, deleteEvent)
  .put(protect, admin, upload.single('image'), updateEvent);

module.exports = router;
