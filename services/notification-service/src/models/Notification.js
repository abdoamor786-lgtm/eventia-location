const mongoose = require("mongoose");

// Notification envoyée à un client (enregistrée en base uniquement).
const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
