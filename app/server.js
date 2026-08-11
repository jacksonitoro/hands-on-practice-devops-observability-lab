const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        service: "devops-observability-lab",
        status: "running"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

app.get("/error", (req, res) => {
    res.status(500).json({
        status: "error",
        message: "Simulated application error"
    });
});

app.listen(PORT, () => {
    console.log(`DevOps Lab application running on port ${PORT}`);
});