const asyncHandler = require('express-async-handler');
const { Contact, Newsletter } = require('../models/Contact');

const submitContact = asyncHandler(async (req, res) => {
  const contact = await Contact.create(req.body);
  res.status(201).json(contact);
});

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({}).sort({ createdAt: -1 });
  res.json(contacts);
});

const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const exists = await Newsletter.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error('Already subscribed');
  }
  await Newsletter.create({ email });
  res.status(201).json({ message: 'Subscribed successfully' });
});

const getSubscribers = asyncHandler(async (req, res) => {
  const subscribers = await Newsletter.find({}).sort({ createdAt: -1 });
  res.json(subscribers);
});

module.exports = { submitContact, getContacts, subscribeNewsletter, getSubscribers };
