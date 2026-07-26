const Materiel = require("../models/Materiel");

class MaterielRepository {
  async findAll() {
    return Materiel.find();
  }

  async findById(id) {
    return Materiel.findById(id);
  }

  async create(data) {
    return Materiel.create(data);
  }

  async update(id, data) {
    return Materiel.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return Materiel.findByIdAndDelete(id);
  }

  // Décrémente le stock de façon atomique, seulement si suffisant.
  async decrementStock(id, quantity) {
    return Materiel.findOneAndUpdate(
      { _id: id, availableQuantity: { $gte: quantity } },
      { $inc: { availableQuantity: -quantity } },
      { new: true }
    );
  }

  async incrementStock(id, quantity) {
    return Materiel.findByIdAndUpdate(
      id,
      { $inc: { availableQuantity: quantity } },
      { new: true }
    );
  }
}

module.exports = new MaterielRepository();
