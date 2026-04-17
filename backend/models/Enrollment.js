const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  course: { type: String, required: true },
  grade: { type: String },
  createdAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["new", "contacted", "enrolled"],
    default: "new",
  },
});

module.exports = mongoose.model("Enrollment", enrollmentSchema);
