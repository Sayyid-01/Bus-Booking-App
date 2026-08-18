import express from "express";
const router = express.Router();

import busController from "../controllers/busController.js";
import bookingController from "../controllers/bookingController.js";

router.post("/", busController.createBus);

router.get("/:id/bookings", bookingController.getBusBookings);

export default router;