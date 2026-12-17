
const express = require("express");

const { protect, authorize } = require("../middleware/authMiddleware");
const { getMyProfile } = require("../controllers/userController");

const router = express.Router();

// Only authenticated user can view their own profile!
router.get("/me", protect, getMyProfile);

// Only mechanics can access this route
router.get(
    "/mechanic-area",
    protect,
    authorize("MECHANIC"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome to the mechanic area",
        });
    }
);

module.exports = router;