require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const reservationRoutes = require("./src/routes/reservationRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/reservations", reservationRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({ message: err.message || "Erreur interne" });
});

const PORT = process.env.PORT || 4003;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/eventia_reservations";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Service Réservation connecté à MongoDB");
    app.listen(PORT, () => console.log(`Service Réservation démarré sur le port ${PORT}`));
  })
  .catch((err) => console.error("Erreur de connexion MongoDB :", err));

module.exports = app;
