import Bus from "../models/Bus.js";

const createBus = async (req,res)=>{
    try {
        const bus =await Bus.create(req.body);
        res.status(201).json(bus)
    } catch (error) {
        res.status(500).json(error)
    }
}


export default {createBus};