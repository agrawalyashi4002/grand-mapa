const mongoose = require('mongoose');

const audioFileSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  languageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Language',
    required: true,
  },
  audioURL: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('AudioFile', audioFileSchema);
