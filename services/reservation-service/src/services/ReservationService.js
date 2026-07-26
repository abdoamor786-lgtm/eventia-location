const reservationRepository = require("../repositories/ReservationRepository");
const clientApi = require("../external/ClientApi");
const materielApi = require("../external/MaterielApi");
const notificationApi = require("../external/NotificationApi");

const MILLISECONDS_PER_DAY = 1000 * 60 * 60 * 24;

class ReservationService {
  async getAllReservations() {
    return reservationRepository.findAll();
  }

  validerDates(startDate, endDate) {
    if (new Date(endDate) < new Date(startDate)) {
      const error = new Error("La date de fin ne peut pas précéder la date de début");
      error.statusCode = 400;
      throw error;
    }
  }

  validerQuantite(quantity) {
    if (!quantity || quantity < 1) {
      const error = new Error("La quantité doit être supérieure ou égale à un");
      error.statusCode = 400;
      throw error;
    }
  }

  calculerPrixTotal(startDate, endDate, quantity, dailyPrice) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    // Nombre de jours incluant le premier et le dernier jour.
    const nbJours = Math.round((end - start) / MILLISECONDS_PER_DAY) + 1;
    return nbJours * quantity * dailyPrice;
  }

  async createReservation({ clientId, equipmentId, quantity, startDate, endDate }) {
    // 1. Validations métier de base
    this.validerQuantite(quantity);
    this.validerDates(startDate, endDate);

    // 2. Vérifier que le client existe
    const client = await clientApi.getClientById(clientId);
    if (!client) {
      const error = new Error("Client introuvable");
      error.statusCode = 404;
      throw error;
    }

    // 3. Vérifier que le matériel existe
    const materiel = await materielApi.getMaterielById(equipmentId);
    if (!materiel) {
      const error = new Error("Matériel introuvable");
      error.statusCode = 404;
      throw error;
    }

    // 4. Réserver la quantité (vérifie la disponibilité de façon atomique)
    await materielApi.reserve(equipmentId, quantity);

    // 5. Calculer le prix total
    const totalPrice = this.calculerPrixTotal(
      startDate,
      endDate,
      quantity,
      materiel.dailyPrice
    );

    // 6. Créer la réservation
    const reservation = await reservationRepository.create({
      clientId,
      clientName: client.name,
      equipmentId,
      equipmentName: materiel.name,
      quantity,
      startDate,
      endDate,
      totalPrice,
      status: "CONFIRMED"
    });

    // 7. Déclencher une notification (best-effort, ne bloque pas la réservation)
    await notificationApi.createNotification(
      client.email,
      `Votre réservation de ${quantity} x ${materiel.name} a été confirmée. Prix total : ${totalPrice}$.`,
      "RESERVATION_CONFIRMED"
    );

    return reservation;
  }

  async cancelReservation(id) {
    const reservation = await reservationRepository.findById(id);
    if (!reservation) {
      return null;
    }

    if (reservation.status === "CANCELLED") {
      const error = new Error("La réservation est déjà annulée");
      error.statusCode = 409;
      throw error;
    }

    // Remettre la quantité dans l'inventaire du matériel
    await materielApi.release(reservation.equipmentId, reservation.quantity);

    const updated = await reservationRepository.updateStatus(id, "CANCELLED");

    // Notification best-effort
    const client = await clientApi.getClientById(reservation.clientId);
    await notificationApi.createNotification(
      client ? client.email : reservation.clientId,
      `Votre réservation de ${reservation.quantity} x ${reservation.equipmentName} a été annulée.`,
      "RESERVATION_CANCELLED"
    );

    return updated;
  }
}

module.exports = new ReservationService();
