const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB
connectDB();

// Routes
app.use("/api/users", require("./routes/userRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
