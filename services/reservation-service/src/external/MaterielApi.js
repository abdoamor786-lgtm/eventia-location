const axios = require("axios");

const MATERIEL_SERVICE_URL =
  process.env.MATERIEL_SERVICE_URL || "http://localhost:4002/api/equipements";

// Implémentation de l'interface IMaterielAPI : appels REST vers le Service Matériel.
class MaterielApi {
  async getMaterielById(id) {
    try {
      const response = await axios.get(`${MATERIEL_SERVICE_URL}/${id}`);
      return response.data;
    } catch (err) {
      if (err.response && err.response.status === 404) {
        return null;
      }
      throw err;
    }
  }

  async reserve(id, quantity) {
    try {
      const response = await axios.put(`${MATERIEL_SERVICE_URL}/${id}/reserve`, { quantity });
      return response.data;
    } catch (err) {
      if (err.response) {
        const error = new Error(err.response.data.message || "Réservation du matériel refusée");
        error.statusCode = err.response.status;
        throw error;
      }
      throw err;
    }
  }

  async release(id, quantity) {
    try {
      const response = await axios.put(`${MATERIEL_SERVICE_URL}/${id}/release`, { quantity });
      return response.data;
    } catch (err) {
      if (err.response) {
        const error = new Error(err.response.data.message || "Libération du matériel échouée");
        error.statusCode = err.response.status;
        throw error;
      }
      throw err;
    }
  }
}

module.exports = new MaterielApi();
