const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
    {
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        make: {
            type: String,
            required: true,
            trim: true,
        },

        model: {
            type: String,
            required: true,
            trim: true,
        },

        year: {
            type: Number,
            required: true,
            min: 1900,
            max: new Date().getFullYear() + 1,
        },

        vehicleType: {
            type: String,
            enum: ["ICE", "EV", "HYBRID"],
            required: true,
        },

        registrationNumber: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true,
        },

        color: {
            type: String,
            trim: true,
        },
    },
    { timestamps: true }
);

vehicleSchema.index({ ownerId: 1 });

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

module.exports = Vehicle;