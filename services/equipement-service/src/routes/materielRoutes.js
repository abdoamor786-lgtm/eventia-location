const express = require("express");
const materielController = require("../controllers/MaterielController");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

// GET /api/equipements
router.get("/", asyncHandler(materielController.getAll));

// GET /api/equipements/:id
router.get("/:id", asyncHandler(materielController.getById));

// POST /api/equipements
router.post("/", asyncHandler(materielController.create));

// PUT /api/equipements/:id
router.put("/:id", asyncHandler(materielController.update));

// PUT /api/equipements/:id/reserve
router.put("/:id/reserve", asyncHandler(materielController.reserve));

// PUT /api/equipements/:id/release
router.put("/:id/release", asyncHandler(materielController.release));

// DELETE /api/equipements/:id
router.delete("/:id", asyncHandler(materielController.delete));

module.exports = router;
