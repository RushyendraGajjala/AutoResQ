const Vehicle = require("../models/Vehicle");

// Register a vehicle
const registerVehicle = async (req, res) => {
    try {
        const {
            make,
            model,
            year,
            vehicleType,
            registrationNumber,
            color,
        } = req.body;

        if (
            !make ||
            !model ||
            !year ||
            !vehicleType ||
            !registrationNumber
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required vehicle details",
            });
        }

        const existingVehicle = await Vehicle.findOne({
            registrationNumber: registrationNumber.trim().toUpperCase(),
        });

        if (existingVehicle) {
            return res.status(409).json({
                success: false,
                message: "Vehicle is already registered",
            });
        }

        const vehicle = await Vehicle.create({
            ownerId: req.user._id,
            make,
            model,
            year,
            vehicleType,
            registrationNumber,
            color,
        });

        return res.status(201).json({
            success: true,
            message: "Vehicle registered successfully",
            data: vehicle,
        });
    } catch (error) {
        console.error("Vehicle registration error:", error.message);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Vehicle registration number already exists",
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// Get all vehicles belonging to logged-in user
const getMyVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({
            ownerId: req.user._id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// Delete a vehicle belonging to logged-in user
const deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findOneAndDelete({
            _id: req.params.id,
            ownerId: req.user._id,
        });

        if (!vehicle) {
            return res.status(404).json({
                success: false,
                message: "Vehicle not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Vehicle deleted successfully",
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid vehicle ID",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = {
    registerVehicle,
    getMyVehicles,
    deleteVehicle,
};