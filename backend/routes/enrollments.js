const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");
const { sendEnrollmentNotification } = require("../bot/telegram");

router.post("/", async (req, res) => {
  try {
    const enrollment = await Enrollment.create(req.body);

    try {
      await sendEnrollmentNotification(enrollment);
    } catch (tgErr) {
      console.error(
        "⚠️ Ошибка Telegram (chat not found), но заявка в базе:",
        tgErr.message,
      );
    }

    return res.status(201).json({ success: true, enrollment });
  } catch (err) {
    console.error("❌ Ошибка валидации БД:", err.message);
    return res.status(400).json({ success: false, message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const enrollments = await Enrollment.find().sort({ createdAt: -1 });
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
