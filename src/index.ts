import express, { type Request, type Response } from "express";

interface ApiStatusResponse {
  readonly message: string;
  readonly status: "ok";
  readonly timestamp: string;
}

interface ApiRootResponse extends ApiStatusResponse {
  readonly service: string;
}



const createStatusPayload = (message: string): ApiStatusResponse => ({
  message,
  status: "ok",
  timestamp: new Date().toISOString(),
});

const app = express();

app.disable("x-powered-by");
app.use(express.json());

app.get("/", (_request: Request, response: Response<ApiRootResponse>): void => {
  response.status(200).json({
    ...createStatusPayload("TeamForge API is running"),
    service: "teamforge",
  });
});

app.get("/api/test", (_request: Request, response: Response<ApiStatusResponse>): void => {
  response.status(200).json(createStatusPayload("Test API endpoint is working"));
});

export default app;