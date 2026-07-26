const notificationService = require("../services/NotificationService");

class NotificationController {
  async getAll(req, res) {
    const notifications = await notificationService.getAllNotifications();
    return res.status(200).json(notifications);
  }

  async create(req, res) {
    const { recipient, message, type } = req.body;
    if (!recipient || !message || !type) {
      return res.status(400).json({ message: "recipient, message et type sont requis" });
    }
    const notification = await notificationService.createNotification({
      recipient,
      message,
      type
    });
    return res.status(201).json(notification);
  }
}

module.exports = new NotificationController();
