const mongoose = require("mongoose");

const serviceRequestSchema = new mongoose.Schema(
    {
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        vehicleId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Vehicle",
            required: true,
        },

        serviceType: {
            type: String,
            enum: [
                "MECHANIC",
                "TOWING",
                "BATTERY_ASSISTANCE",
                "TYRE_ASSISTANCE",
                "FUEL_DELIVERY",
                "EV_CHARGING",
                "LOCKOUT_ASSISTANCE",
            ],
            required: true,
        },

        description: {
            type: String,
            trim: true,
            maxlength: 1000,
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                required: true,
            },
            coordinates: {
                type: [Number],
                required: true,
                validate: {
                    validator: function (coordinates) {
                        return (
                            coordinates.length === 2 &&
                            coordinates[0] >= -180 &&
                            coordinates[0] <= 180 &&
                            coordinates[1] >= -90 &&
                            coordinates[1] <= 90
                        );
                    },
                    message: "Invalid coordinates. Use [longitude, latitude].",
                },
            },
        },

        status: {
            type: String,
            enum: [
                "SEARCHING",
                "ASSIGNED",
                "ARRIVED",
                "IN_PROGRESS",
                "COMPLETED",
                "CANCELLED",
                "EXPIRED",
            ],
            default: "SEARCHING",
        },

        assignedProviderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },

        requestedAt: {
            type: Date,
            default: Date.now,
        },

        assignedAt: {
            type: Date,
            default: null,
        },

        completedAt: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

// Enables nearby service-request searches.
serviceRequestSchema.index({ location: "2dsphere" });

// Helps retrieve a customer's request history.
serviceRequestSchema.index({ customerId: 1, createdAt: -1 });

// Helps providers find requests by status.
serviceRequestSchema.index({ status: 1, createdAt: -1 });

const ServiceRequest = mongoose.model(
    "ServiceRequest",
    serviceRequestSchema
);

module.exports = ServiceRequest;