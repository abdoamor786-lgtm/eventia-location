const Reservation = require("../models/Reservation");

class ReservationRepository {
  async findAll() {
    return Reservation.find();
  }

  async findById(id) {
    return Reservation.findById(id);
  }

  async create(data) {
    return Reservation.create(data);
  }

  async updateStatus(id, status) {
    return Reservation.findByIdAndUpdate(id, { status }, { new: true });
  }
}

module.exports = new ReservationRepository();
