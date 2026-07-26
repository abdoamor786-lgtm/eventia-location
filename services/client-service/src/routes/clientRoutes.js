const express = require("express");
const clientController = require("../controllers/ClientController");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

// GET /api/clients
router.get("/", asyncHandler(clientController.getAll));

// GET /api/clients/:id
router.get("/:id", asyncHandler(clientController.getById));

// POST /api/clients
router.post("/", asyncHandler(clientController.create));

// PUT /api/clients/:id
router.put("/:id", asyncHandler(clientController.update));

// DELETE /api/clients/:id
router.delete("/:id", asyncHandler(clientController.delete));

module.exports = router;
