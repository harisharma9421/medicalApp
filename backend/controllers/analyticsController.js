const SymptomCheck = require('../models/SymptomCheck');

exports.getSymptomAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const checks = await SymptomCheck.find({ userId }).sort({ createdAt: 1 }).lean();
    const totalChecks = checks.length;

    const byCondition = new Map();
    const byMonth = new Map();

    checks.forEach((c) => {
      const cond = c.condition || 'Unknown';
      byCondition.set(cond, (byCondition.get(cond) || 0) + 1);

      const date = new Date(c.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      byMonth.set(monthKey, (byMonth.get(monthKey) || 0) + 1);
    });

    const conditionDistribution = Array.from(byCondition.entries()).map(
      ([condition, count]) => ({
        condition,
        count,
      })
    );

    const monthlyActivity = Array.from(byMonth.entries())
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([month, count]) => ({ month, count }));

    return res.json({
      totalChecks,
      conditionDistribution,
      monthlyActivity,
    });
  } catch (err) {
    return next(err);
  }
};

