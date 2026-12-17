const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const {
    applyAsProvider,
    getMyProviderProfile,
} = require("../controllers/providerController");

const router = express.Router();

router.post("/apply", protect, applyAsProvider);
router.get("/me", protect, getMyProviderProfile);

module.exports = router;