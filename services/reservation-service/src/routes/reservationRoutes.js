const express = require("express");
const reservationController = require("../controllers/ReservationController");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

// GET /api/reservations
router.get("/", asyncHandler(reservationController.getAll));

// POST /api/reservations
router.post("/", asyncHandler(reservationController.create));

// PUT /api/reservations/:id/cancel
router.put("/:id/cancel", asyncHandler(reservationController.cancel));

module.exports = router;
