const express = require("express");
const notificationController = require("../controllers/NotificationController");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

// GET /api/notifications
router.get("/", asyncHandler(notificationController.getAll));

// POST /api/notifications
router.post("/", asyncHandler(notificationController.create));

module.exports = router;
