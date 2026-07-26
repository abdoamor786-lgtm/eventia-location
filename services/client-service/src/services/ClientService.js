const clientRepository = require("../repositories/ClientRepository");

class ClientService {
  async getAllClients() {
    return clientRepository.findAll();
  }

  async getClientById(id) {
    return clientRepository.findById(id);
  }

  async createClient({ name, email, phone }) {
    const existing = await clientRepository.findByEmail(email);
    if (existing) {
      const error = new Error("Un client avec ce courriel existe déjà");
      error.statusCode = 409;
      throw error;
    }
    return clientRepository.create({ name, email, phone });
  }

  async updateClient(id, { name, email, phone }) {
    if (email) {
      const existing = await clientRepository.findByEmail(email);
      if (existing && existing._id.toString() !== id) {
        const error = new Error("Un autre client utilise déjà ce courriel");
        error.statusCode = 409;
        throw error;
      }
    }
    return clientRepository.update(id, { name, email, phone });
  }

  async deleteClient(id) {
    return clientRepository.delete(id);
  }
}

module.exports = new ClientService();
