const Notification = require("../models/Notification");

class NotificationRepository {
  async findAll() {
    // De la plus récente à la plus ancienne.
    return Notification.find().sort({ createdAt: -1 });
  }

  async create(data) {
    return Notification.create(data);
  }
}

module.exports = new NotificationRepository();
