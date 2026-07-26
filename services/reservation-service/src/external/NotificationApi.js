const axios = require("axios");

const NOTIFICATION_SERVICE_URL =
  process.env.NOTIFICATION_SERVICE_URL || "http://localhost:4004/api/notifications";

// Implémentation de l'interface INotificationAPI : appels REST vers le Service Notification.
class NotificationApi {
  async createNotification(recipient, message, type) {
    try {
      const response = await axios.post(NOTIFICATION_SERVICE_URL, { recipient, message, type });
      return response.data;
    } catch (err) {
      // Une notification manquée ne doit pas faire échouer la réservation :
      // on journalise l'erreur sans interrompre le flux principal.
      console.error("Échec de l'envoi de la notification :", err.message);
      return null;
    }
  }
}

module.exports = new NotificationApi();
