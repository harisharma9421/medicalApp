const ContactMessage = require('../models/ContactMessage');

exports.submitContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res
        .status(400)
        .json({ message: 'Name is required and must be at least 2 characters.' });
    }
    if (
      !email ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({ message: 'A valid email address is required.' });
    }
    if (
      !message ||
      typeof message !== 'string' ||
      message.trim().length < 10 ||
      message.trim().length > 4000
    ) {
      return res.status(400).json({
        message: 'Message is required and must be between 10 and 4000 characters.',
      });
    }

    const doc = await ContactMessage.create({
      userId: req.user ? req.user.id : undefined,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });

    return res.status(201).json({
      id: doc._id,
      createdAt: doc.createdAt,
    });
  } catch (err) {
    return next(err);
  }
};

