import User from "./User.js";
import Bus from "./Bus.js";
import Booking from "./Booking.js";

User.hasMany(Booking, {foreignKey: "userId",});
Booking.belongsTo(User, {foreignKey: "userId",});

Bus.hasMany(Booking, {foreignKey: "busId",});
Booking.belongsTo(Bus, {foreignKey: "busId",});

export default {User, Bus, Booking};