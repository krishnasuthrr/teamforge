import express, {} from "express";
const DEFAULT_PORT = 3000;
const DEFAULT_HOST = "0.0.0.0";
const resolvePort = (value) => {
    if (value === undefined) {
        return DEFAULT_PORT;
    }
    const port = Number.parseInt(value, 10);
    if (!Number.isInteger(port) || port < 1 || port > 65_535) {
        throw new Error(`Invalid PORT value: ${value}`);
    }
    return port;
};
const createStatusPayload = (message) => ({
    message,
    status: "ok",
    timestamp: new Date().toISOString(),
});
const app = express();
const port = resolvePort(process.env["PORT"]);
const host = process.env["HOST"] ?? DEFAULT_HOST;
app.disable("x-powered-by");
app.use(express.json());
app.get("/", (_request, response) => {
    response.status(200).json({
        ...createStatusPayload("TeamForge API is running"),
        service: "teamforge",
    });
});
app.get("/api/test", (_request, response) => {
    response.status(200).json(createStatusPayload("Test API endpoint is working"));
});
const server = app.listen(port, host, () => {
    console.log(`TeamForge API listening at http://${host}:${port}`);
});
const shutdown = (signal) => {
    console.log(`${signal} received. Closing HTTP server.`);
    server.close((error) => {
        if (error !== undefined) {
            console.error("HTTP server closed with an error.", error);
            process.exit(1);
        }
        console.log("HTTP server closed.");
        process.exit(0);
    });
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
//# sourceMappingURL=index.js.map