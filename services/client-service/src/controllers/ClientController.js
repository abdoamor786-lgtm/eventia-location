const clientService = require("../services/ClientService");

class ClientController {
  async getAll(req, res) {
    const clients = await clientService.getAllClients();
    return res.status(200).json(clients);
  }

  async getById(req, res) {
    const client = await clientService.getClientById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: "Client introuvable" });
    }
    return res.status(200).json(client);
  }

  async create(req, res) {
    try {
      const { name, email, phone } = req.body;
      if (!name || !email || !phone) {
        return res.status(400).json({ message: "name, email et phone sont requis" });
      }
      const client = await clientService.createClient({ name, email, phone });
      return res.status(201).json(client);
    } catch (err) {
      return res.status(err.statusCode || 400).json({ message: err.message });
    }
  }

  async update(req, res) {
    try {
      const client = await clientService.updateClient(req.params.id, req.body);
      if (!client) {
        return res.status(404).json({ message: "Client introuvable" });
      }
      return res.status(200).json(client);
    } catch (err) {
      return res.status(err.statusCode || 400).json({ message: err.message });
    }
  }

  async delete(req, res) {
    const client = await clientService.deleteClient(req.params.id);
    if (!client) {
      return res.status(404).json({ message: "Client introuvable" });
    }
    return res.status(204).send();
  }
}

module.exports = new ClientController();
