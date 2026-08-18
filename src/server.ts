import app from "./index.js";

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = "localhost";

const resolvePort = (value: string | undefined): number => {
  if (value === undefined) {
    return DEFAULT_PORT;
  }

  const port = Number.parseInt(value, 10);

  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error(`Invalid PORT value: ${value}`);
  }

  return port;
};

const port = resolvePort(process.env["PORT"]);
const host = process.env["HOST"] ?? DEFAULT_HOST;

const server = app.listen(port, host, (): void => {
  console.log(`TeamForge API listening at http://${host}:${port}`);
});

const shutdown = (signal: NodeJS.Signals): void => {
  console.log(`${signal} received. Closing HTTP server.`);

  server.close((error: Error | undefined): void => {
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