const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const playerRoutes = require("./routes/playerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/players", playerRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/footballDB")
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

app.get("/", (req, res) => {
    res.send("Football API is running");
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});