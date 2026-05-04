const express = require('express');
const router = express.Router();
const { submitContact, getContacts, subscribeNewsletter, getSubscribers } = require('../controllers/contactController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', submitContact);
router.get('/', protect, admin, getContacts);
router.post('/subscribe', subscribeNewsletter);
router.get('/subscribers', protect, admin, getSubscribers);

module.exports = router;
