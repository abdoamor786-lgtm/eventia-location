const reservationService = require("../services/ReservationService");

class ReservationController {
  async getAll(req, res) {
    const reservations = await reservationService.getAllReservations();
    return res.status(200).json(reservations);
  }

  async create(req, res) {
    try {
      const { clientId, equipmentId, quantity, startDate, endDate } = req.body;
      if (!clientId || !equipmentId || !quantity || !startDate || !endDate) {
        return res.status(400).json({
          message: "clientId, equipmentId, quantity, startDate et endDate sont requis"
        });
      }
      const reservation = await reservationService.createReservation({
        clientId,
        equipmentId,
        quantity,
        startDate,
        endDate
      });
      return res.status(201).json(reservation);
    } catch (err) {
      return res.status(err.statusCode || 400).json({ message: err.message });
    }
  }

  async cancel(req, res) {
    try {
      const reservation = await reservationService.cancelReservation(req.params.id);
      if (!reservation) {
        return res.status(404).json({ message: "Réservation introuvable" });
      }
      return res.status(200).json(reservation);
    } catch (err) {
      return res.status(err.statusCode || 400).json({ message: err.message });
    }
  }
}

module.exports = new ReservationController();
