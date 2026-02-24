const ReportHistory = require('../models/ReportHistory');

exports.listReports = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const reports = await ReportHistory.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    const items = reports.map((r) => ({
      id: r._id,
      symptomCheckId: r.symptomCheckId,
      filename: r.filename,
      createdAt: r.createdAt,
    }));

    return res.json(items);
  } catch (err) {
    return next(err);
  }
};

