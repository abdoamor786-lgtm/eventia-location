const Client = require("../models/Client");

class ClientRepository {
  async findAll() {
    return Client.find();
  }

  async findById(id) {
    return Client.findById(id);
  }

  async findByEmail(email) {
    return Client.findOne({ email });
  }

  async create(data) {
    return Client.create(data);
  }

  async update(id, data) {
    return Client.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id) {
    return Client.findByIdAndDelete(id);
  }
}

module.exports = new ClientRepository();
