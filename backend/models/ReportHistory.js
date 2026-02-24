const mongoose = require('mongoose');

const reportHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    symptomCheckId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SymptomCheck',
      required: true,
    },
    filename: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false }
);

module.exports = mongoose.model('ReportHistory', reportHistorySchema);

