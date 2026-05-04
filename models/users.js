const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const UserSchema = new mongoose.Schema({
    nationality: String,
    travelStyle: {
        type: String,
        enum: ["Luxury", "Backpacking", "Adventure", "Cultural"]
    },
    favoriteContinent: String
});

UserSchema.plugin(passportLocalMongoose); // adds username & password

module.exports = mongoose.model("User", UserSchema);