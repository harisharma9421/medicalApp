const mongoose = require('mongoose');

const userStatsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
      required: true,
    },
    totalChecks: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastCheckAt: {
      type: Date,
      default: null,
    },
    mostCommonCondition: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserStats', userStatsSchema);

