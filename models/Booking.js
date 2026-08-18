import { DataTypes } from "sequelize";
import sequelize from "../config/db-connection.js";


const Booking = sequelize.define("Booking", {
    seatNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
})

export default Booking;