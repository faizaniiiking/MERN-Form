const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.post("/submit", async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = new User({ name, email });
    await user.save();

    res.json({ message: "Data saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
