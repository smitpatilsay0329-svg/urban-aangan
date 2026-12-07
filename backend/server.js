
const express = require("express");
const cors = require("cors");

const { analyzeComplaint } = require("./complaintAI");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Urban Aangan Backend is running!"
    });
});

// AI complaint analysis route
app.post("/api/analyze-complaint", (req, res) => {
    try {
        const { description } = req.body;

        if (!description || typeof description !== "string" || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid complaint description."
            });
        }

        const analysis = analyzeComplaint(description.trim());

        return res.json({
            success: true,
            analysis
        });

    } catch (error) {
        console.error("Complaint analysis error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to analyse complaint."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Urban Aangan backend running at http://localhost:${PORT}`);
});
