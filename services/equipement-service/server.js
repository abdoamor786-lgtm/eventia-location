require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const materielRoutes = require("./src/routes/materielRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/equipements", materielRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({ message: err.message || "Erreur interne" });
});

const PORT = process.env.PORT || 4002;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/eventia_equipements";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Service Matériel connecté à MongoDB");
    app.listen(PORT, () => console.log(`Service Matériel démarré sur le port ${PORT}`));
  })
  .catch((err) => console.error("Erreur de connexion MongoDB :", err));

module.exports = app;
