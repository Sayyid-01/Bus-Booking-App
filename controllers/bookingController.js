import Booking from "../models/Booking.js";
import Bus from "../models/Bus.js";
import User from "../models/User.js";
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json(err);
  }
};


const getUserBookings = async (req, res)=>{
    const userId = req.params.id;
    const bookings = await Booking.findAll({
        where: {
            userId
        },
        include: [
            {
                model: Bus,
                attributes: ["busNumber"],
            }
        ]
    })
    res.status(200).json(bookings)
}


const getBusBookings = async (req, res)=>{
    const busId = req.params.id;
    const bookings = await Booking.findAll({
        where: {
            busId
        },
        include: [
            {
                model: User,
                attributes: ["name", "email"],
            }
        ]
    })
    res.status(200).json(bookings)
}


export default {createBooking, getUserBookings, getBusBookings};