import express from "express";
const router = express.Router();

import userController from "../controllers/userController.js";
import bookingController from "../controllers/bookingController.js";

router.post("/", userController.createUser);

router.get("/:id/bookings", bookingController.getUserBookings);

export default router;