import express from "express";
const router = express.Router();

import bookingController from "../controllers/bookingController.js";

router.post("/", bookingController.createBooking);

export default router;