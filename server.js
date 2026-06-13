const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/newsletterDB")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const newsletterSchema = new mongoose.Schema({
    subject: String,
    category: String,
    body: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Newsletter = mongoose.model(
    "Newsletter",
    newsletterSchema
);

// Home Route
app.get("/", (req, res) => {
    res.send("📰 Custom Newsletter Archive Backend Running!");
});

// Get all newsletters
app.get("/newsletters", async (req, res) => {
    const data = await Newsletter.find()
        .sort({ createdAt: -1 });

    res.json(data);
});

// Get single newsletter
app.get("/newsletters/:id", async (req, res) => {
    const data = await Newsletter.findById(
        req.params.id
    );

    res.json(data);
});

// Save newsletter
app.post("/newsletters", async (req, res) => {
    const newsletter = new Newsletter(req.body);

    await newsletter.save();

    res.json({
        success: true,
        message: "Newsletter Saved!"
    });
});

// Delete newsletter (optional)
app.delete("/newsletters/:id", async (req, res) => {
    await Newsletter.findByIdAndDelete(
        req.params.id
    );

    res.json({
        success: true,
        message: "Newsletter Deleted!"
    });
});

app.listen(PORT, () => {
    console.log(
        `🚀 Server running on http://localhost:${PORT}`
    );
});