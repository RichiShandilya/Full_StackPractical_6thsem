const mongoose = require("mongoose");

const journalSchema = new mongoose.Schema({
    destination: {
        type: String,
        required: true,
        immutable: true // 🔥 IMPORTANT
    },
    arrivalDate: Date,
    departureDate: Date,
    experience: String,
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
});

module.exports = mongoose.model("Journal", journalSchema);