import "dotenv/config";
import express from "express";
import sequelize from "./config/db-connection.js";
import "./models/index.js";
import userRoutes from "./routes/userRoutes.js";
import busRoutes from "./routes/busRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);
app.use("/bookings", bookingRoutes);

sequelize.sync().then(() => {
    console.log("Database Connected!");

    app.listen(process.env.PORT || 3000, () => {
      console.log(`Server is running on port ${process.env.PORT || 3000}`);
    });
  })
  .catch((err) => {
    console.error("Database Error:", err);
  });