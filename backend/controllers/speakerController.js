const asyncHandler = require('express-async-handler');
const Speaker = require('../models/Speaker');

const getSpeakers = asyncHandler(async (req, res) => {
  const speakers = await Speaker.find({});
  res.json(speakers);
});

const createSpeaker = asyncHandler(async (req, res) => {
  const { name, bio, twitter, linkedin, facebook } = req.body;
  const image = req.file ? `uploads/${req.file.filename}` : '';

  const speaker = new Speaker({
    name,
    bio,
    image,
    socialLinks: { twitter, linkedin, facebook }
  });

  const createdSpeaker = await speaker.save();
  res.status(201).json(createdSpeaker);
});

const updateSpeaker = asyncHandler(async (req, res) => {
  const { name, bio, twitter, linkedin, facebook } = req.body;
  const speaker = await Speaker.findById(req.params.id);

  if (speaker) {
    speaker.name = name || speaker.name;
    speaker.bio = bio || speaker.bio;
    speaker.socialLinks = {
      twitter: twitter || speaker.socialLinks.twitter,
      linkedin: linkedin || speaker.socialLinks.linkedin,
      facebook: facebook || speaker.socialLinks.facebook
    };
    if (req.file) {
      speaker.image = `uploads/${req.file.filename}`;
    }

    const updatedSpeaker = await speaker.save();
    res.json(updatedSpeaker);
  } else {
    res.status(404);
    throw new Error('Speaker not found');
  }
});

const deleteSpeaker = asyncHandler(async (req, res) => {
  const speaker = await Speaker.findById(req.params.id);
  if (speaker) {
    await speaker.deleteOne();
    res.json({ message: 'Speaker removed' });
  } else {
    res.status(404);
    throw new Error('Speaker not found');
  }
});

const getSpeakerById = asyncHandler(async (req, res) => {
  const speaker = await Speaker.findById(req.params.id);

  if (speaker) {
    res.json(speaker);
  } else {
    res.status(404);
    throw new Error('Speaker not found');
  }
});

module.exports = { getSpeakers, getSpeakerById, createSpeaker, updateSpeaker, deleteSpeaker };
