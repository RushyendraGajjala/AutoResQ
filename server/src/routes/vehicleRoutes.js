const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const {
    registerVehicle,
    getMyVehicles,
    deleteVehicle,
} = require("../controllers/vehicleController");

const router = express.Router();

router.post("/", protect, registerVehicle);
router.get("/my-vehicles", protect, getMyVehicles);
router.delete("/:id", protect, deleteVehicle);

module.exports = router;