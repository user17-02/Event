const mongoose = require('mongoose');

const speakerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  image: { type: String, required: true },
  socialLinks: {
    twitter: { type: String },
    linkedin: { type: String },
    facebook: { type: String }
  }
}, { timestamps: true });

const Speaker = mongoose.model('Speaker', speakerSchema);
module.exports = Speaker;
