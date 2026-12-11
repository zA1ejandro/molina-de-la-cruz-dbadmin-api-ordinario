import express from "express";
import endpointsRoutes from "./routes/endpoints.routes.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", endpointsRoutes);

export default app;