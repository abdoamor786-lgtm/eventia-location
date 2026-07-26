const axios = require("axios");

const CLIENT_SERVICE_URL = process.env.CLIENT_SERVICE_URL || "http://localhost:4001/api/clients";

// Implémentation de l'interface IClientAPI : appels REST vers le Service Client.
class ClientApi {
  async getClientById(id) {
    try {
      const response = await axios.get(`${CLIENT_SERVICE_URL}/${id}`);
      return response.data;
    } catch (err) {
      if (err.response && err.response.status === 404) {
        return null;
      }
      throw err;
    }
  }
}

module.exports = new ClientApi();
