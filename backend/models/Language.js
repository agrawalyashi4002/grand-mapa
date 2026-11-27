const mongoose = require('mongoose');

const languageSchema = new mongoose.Schema({
  languageName: {
    type: String,
    required: true,
  },
  languageCode: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Language', languageSchema);
