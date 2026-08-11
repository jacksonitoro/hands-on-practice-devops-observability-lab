const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 3000;

// Enable default Node.js process metrics
client.collectDefaultMetrics();

const httpRequestsTotal = new client.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests",
    labelNames: ["method", "route", "status_code"],
});

app.use((req, res, next) => {
    res.on("finish", () => {
        httpRequestsTotal.inc({
            method: req.method,
            route: req.path,
            status_code: res.statusCode,
        });
    });

    next();
});

app.get("/", (req, res) => {
    res.json({
        service: "devops-observability-lab",
        status: "running",
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
    });
});

app.get("/error", (req, res) => {
    res.status(500).json({
        status: "error",
        message: "Simulated application error",
    });
});

app.get("/metrics", async (req, res) => {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
});

app.listen(PORT, () => {
    console.log(`DevOps Lab application running on port ${PORT}`);
});