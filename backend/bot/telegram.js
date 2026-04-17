const { Telegraf } = require("telegraf");
require("dotenv").config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

const courseNames = {
  mars: "🚀 Экспедиция на Марс",
  simpleai: "🤖 Simple AI",
  math: "📐 Математика на английском",
  sciencecamp: "🧪 Science Camp",
  "women-ai": "🤍 AI-мастер-класс для женщин",
};

const sendEnrollmentNotification = async (enrollment) => {
  const course = courseNames[enrollment.course] || enrollment.course;
  const text =
    `🌟 *Новая заявка — Supernova!*\n\n` +
    `👤 Имя: ${enrollment.name}\n` +
    `📚 Курс: ${course}\n` +
    `🎓 Класс: ${enrollment.grade || "—"}\n` +
    `📞 Телефон: ${enrollment.phone}\n` +
    `📧 Email: ${enrollment.email || "—"}\n` +
    `🕐 Время: ${new Date().toLocaleString("ru-RU", { timeZone: "Asia/Bishkek" })}`;

  await bot.telegram.sendMessage(process.env.TELEGRAM_ADMIN_CHAT_ID, text, {
    parse_mode: "Markdown",
  });
};

module.exports = { sendEnrollmentNotification };
