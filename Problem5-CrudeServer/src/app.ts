import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import itemRoutes from "./routes/itemRoutes.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/items", itemRoutes);

export default app;
