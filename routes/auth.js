const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");

// Register form
router.get("/register", (req, res) => {
    res.render("auth/register");
});

// Register logic
router.post("/register", async (req, res) => {
    const { username, password, nationality, travelStyle, favoriteContinent } = req.body;

    const user = new User({ username, nationality, travelStyle, favoriteContinent });
    const registeredUser = await User.register(user, password);

    req.login(registeredUser, err => {
        if (err) return res.redirect("/login");
        res.redirect("/journals");
    });
});

// Login form
router.get("/login", (req, res) => {
    res.render("auth/login");
});

// Login logic
router.post("/login",
    passport.authenticate("local", {
        successRedirect: "/journals",
        failureRedirect: "/login"
    })
);

// Logout
router.get("/logout", (req, res) => {
    req.logout(() => {
        res.redirect("/login");
    });
});

module.exports = router;