const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  videoURL: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Video', videoSchema);
