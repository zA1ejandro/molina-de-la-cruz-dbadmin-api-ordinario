import express from "express";
import endpointsRoutes from "./routes/endpoints.routes.js";

const app = express();

app.use(express.json());
app.use("/api", endpointsRoutes);

export default app;