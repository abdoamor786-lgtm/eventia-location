const materielService = require("../services/MaterielService");

class MaterielController {
  async getAll(req, res) {
    const materiels = await materielService.getAllMateriels();
    return res.status(200).json(materiels);
  }

  async getById(req, res) {
    const materiel = await materielService.getMaterielById(req.params.id);
    if (!materiel) {
      return res.status(404).json({ message: "Équipement introuvable" });
    }
    return res.status(200).json(materiel);
  }

  async create(req, res) {
    const { name, category, dailyPrice, availableQuantity } = req.body;
    if (!name || !category || dailyPrice == null || availableQuantity == null) {
      return res.status(400).json({
        message: "name, category, dailyPrice et availableQuantity sont requis"
      });
    }
    const materiel = await materielService.createMateriel({
      name,
      category,
      dailyPrice,
      availableQuantity
    });
    return res.status(201).json(materiel);
  }

  async update(req, res) {
    const materiel = await materielService.updateMateriel(req.params.id, req.body);
    if (!materiel) {
      return res.status(404).json({ message: "Équipement introuvable" });
    }
    return res.status(200).json(materiel);
  }

  async delete(req, res) {
    const materiel = await materielService.deleteMateriel(req.params.id);
    if (!materiel) {
      return res.status(404).json({ message: "Équipement introuvable" });
    }
    return res.status(204).send();
  }

  async reserve(req, res) {
    try {
      const { quantity } = req.body;
      const materiel = await materielService.reserveQuantity(req.params.id, quantity);
      if (!materiel) {
        return res.status(404).json({ message: "Équipement introuvable" });
      }
      return res.status(200).json(materiel);
    } catch (err) {
      return res.status(err.statusCode || 400).json({ message: err.message });
    }
  }

  async release(req, res) {
    try {
      const { quantity } = req.body;
      const materiel = await materielService.releaseQuantity(req.params.id, quantity);
      if (!materiel) {
        return res.status(404).json({ message: "Équipement introuvable" });
      }
      return res.status(200).json(materiel);
    } catch (err) {
      return res.status(err.statusCode || 400).json({ message: err.message });
    }
  }
}

module.exports = new MaterielController();
