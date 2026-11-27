const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  tutorialId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tutorial',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  videoId: {
    type: String,
    default: '',
  }
}, { timestamps: true });

module.exports = mongoose.model('Lesson', lessonSchema);
