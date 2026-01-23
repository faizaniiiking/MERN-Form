const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mern-form")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// API Route to save form data
app.post("/api/users", async (req, res) => {
  try {
    const { name, mobile } = req.body;

    // Simple validation
    if (!name || !mobile) {
      return res.status(400).json({ error: "Name and mobile are required" });
    }

    const user = new User({ name, mobile });
    await user.save();
    res.status(201).json({ message: "User saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
