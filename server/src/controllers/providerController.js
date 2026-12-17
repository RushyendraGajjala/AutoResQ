
const ProviderProfile = require("../models/ProviderProfile");

const applyAsProvider = async (req, res) => {
    try {
        const { providerType, skills, supportedVehicleTypes, serviceRadius } =
            req.body;

        // Validate provider type
        if (!["MECHANIC", "TOWING_PARTNER"].includes(providerType)) {
            return res.status(400).json({
                success: false,
                message: "Invalid provider type",
            });
        }

        // Mechanics must declare at least one skill
        if (
            providerType === "MECHANIC" &&
            (!Array.isArray(skills) || skills.length === 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Mechanics must provide at least one skill",
            });
        }

        // Check whether the user already has a provider profile
        const existingProfile = await ProviderProfile.findOne({
            userId: req.user._id,
        });

        if (existingProfile) {
            return res.status(409).json({
                success: false,
                message: "You have already submitted a provider application",
            });
        }

        const providerProfile = await ProviderProfile.create({
            userId: req.user._id,
            providerType,
            skills: skills || [],
            supportedVehicleTypes: supportedVehicleTypes || [],
            serviceRadius: serviceRadius || 10,
            // Verification and availability remain false by default.
        });

        return res.status(201).json({
            success: true,
            message: "Provider application submitted successfully",
            data: providerProfile,
        });
    } catch (error) {
        console.error("Provider application error:", error.message);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Provider application already exists",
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

const getMyProviderProfile = async (req, res) => {
    try {
        const profile = await ProviderProfile.findOne({
            userId: req.user._id,
        });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Provider application not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: profile,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = {
    applyAsProvider,
    getMyProviderProfile,
};
