const express = require('express');
const router = express.Router();
const { getSpeakers, getSpeakerById, createSpeaker, updateSpeaker, deleteSpeaker } = require('../controllers/speakerController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getSpeakers).post(protect, admin, upload.single('image'), createSpeaker);
router.route('/:id').get(getSpeakerById).put(protect, admin, upload.single('image'), updateSpeaker).delete(protect, admin, deleteSpeaker);

module.exports = router;
