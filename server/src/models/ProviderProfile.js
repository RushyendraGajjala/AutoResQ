const mongoose = require("mongoose");

const providerProfileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        providerType: {
            type: String,
            enum: ["MECHANIC", "TOWING_PARTNER"],
            required: true,
        },

        skills: {
            type: [String],
            default: [],
        },

        supportedVehicleTypes: {
            type: [String],
            enum: ["ICE", "EV", "HYBRID"],
            default: [],
        },

        serviceRadius: {
            type: Number,
            default: 10,
            min: 1,
        },

        isVerified: {
            type: Boolean,
            default: false,
        },

        isAvailable: {
            type: Boolean,
            default: false,
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number],
                default: [0, 0],
            },
        },
    },
    { timestamps: true }
);

providerProfileSchema.index({ location: "2dsphere" });

const ProviderProfile = mongoose.model(
    "ProviderProfile",
    providerProfileSchema
);

module.exports = ProviderProfile;