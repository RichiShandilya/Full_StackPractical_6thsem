const express = require("express");
const router = express.Router();
const Journal = require("../models/journal");

// Middleware
function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
}

// INDEX
router.get("/", isLoggedIn, async (req, res) => {
    const journals = await Journal.find({ author: req.user._id });
    res.render("journals/index", { journals });
});

// NEW
router.get("/new", isLoggedIn, (req, res) => {
    res.render("journals/new");
});

// CREATE
router.post("/", isLoggedIn, async (req, res) => {
    const journal = new Journal(req.body);
    journal.author = req.user._id;
    await journal.save();
    res.redirect("/journals");
});

// SHOW
router.get("/:id", isLoggedIn, async (req, res) => {
    const journal = await Journal.findById(req.params.id);
    res.render("journals/show", { journal });
});

// EDIT
router.get("/:id/edit", isLoggedIn, async (req, res) => {
    const journal = await Journal.findById(req.params.id);
    res.render("journals/edit", { journal });
});

// UPDATE (destination immutable)
router.put("/:id", isLoggedIn, async (req, res) => {
    delete req.body.destination; // 🔥 prevents update
    await Journal.findByIdAndUpdate(req.params.id, req.body);
    res.redirect(`/journals/${req.params.id}`);
});

// DELETE
router.delete("/:id", isLoggedIn, async (req, res) => {
    await Journal.findByIdAndDelete(req.params.id);
    res.redirect("/journals");
});

module.exports = router;