const notificationRepository = require("../repositories/NotificationRepository");

class NotificationService {
  async getAllNotifications() {
    return notificationRepository.findAll();
  }

  async createNotification({ recipient, message, type }) {
    return notificationRepository.create({ recipient, message, type });
  }
}

module.exports = new NotificationService();
