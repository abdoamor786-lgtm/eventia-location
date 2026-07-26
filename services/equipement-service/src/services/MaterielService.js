const materielRepository = require("../repositories/MaterielRepository");

class MaterielService {
  async getAllMateriels() {
    return materielRepository.findAll();
  }

  async getMaterielById(id) {
    return materielRepository.findById(id);
  }

  async createMateriel({ name, category, dailyPrice, availableQuantity }) {
    return materielRepository.create({ name, category, dailyPrice, availableQuantity });
  }

  async updateMateriel(id, data) {
    return materielRepository.update(id, data);
  }

  async deleteMateriel(id) {
    return materielRepository.delete(id);
  }

  async reserveQuantity(id, quantity) {
    if (!quantity || quantity < 1) {
      const error = new Error("La quantité doit être supérieure ou égale à un");
      error.statusCode = 400;
      throw error;
    }
    const materiel = await materielRepository.findById(id);
    if (!materiel) return null;

    const updated = await materielRepository.decrementStock(id, quantity);
    if (!updated) {
      const error = new Error("Quantité disponible insuffisante");
      error.statusCode = 409;
      throw error;
    }
    return updated;
  }

  async releaseQuantity(id, quantity) {
    if (!quantity || quantity < 1) {
      const error = new Error("La quantité doit être supérieure ou égale à un");
      error.statusCode = 400;
      throw error;
    }
    return materielRepository.incrementStock(id, quantity);
  }
}

module.exports = new MaterielService();
