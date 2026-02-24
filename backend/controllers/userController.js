const User = require('../models/User');
const SymptomCheck = require('../models/SymptomCheck');

exports.updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res
        .status(400)
        .json({ message: 'Name is required and must be at least 2 characters.' });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name: name.trim() },
      { new: true }
    ).lean();

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      disclaimerAccepted: user.disclaimerAccepted,
      createdAt: user.createdAt,
    });
  } catch (err) {
    return next(err);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const checks = await SymptomCheck.find({ userId }).sort({ createdAt: -1 }).lean();
    const totalChecks = checks.length;
    const lastCheckAt = totalChecks > 0 ? checks[0].createdAt : null;

    const conditionCounts = new Map();
    checks.forEach((c) => {
      const key = c.condition || 'Unknown';
      conditionCounts.set(key, (conditionCounts.get(key) || 0) + 1);
    });

    let mostCommonCondition = null;
    let maxCount = 0;
    conditionCounts.forEach((count, cond) => {
      if (count > maxCount) {
        maxCount = count;
        mostCommonCondition = cond;
      }
    });

    return res.json({
      totalChecks,
      lastCheckAt,
      mostCommonCondition,
    });
  } catch (err) {
    return next(err);
  }
};

