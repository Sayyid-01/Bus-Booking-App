import { DataTypes } from "sequelize";
import sequelize from "../config/db-connection.js";


const Bus = sequelize.define("Bus", {
    busNumber: {
        type: DataTypes.STRING,
        allowNull: false
    },
    totalSeats: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    availableSeats: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
})

export default Bus;