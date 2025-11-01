import express from "express";
import bodyParser from "body-parser";
import { ScoreController } from "./controllers/ScoreController";
import { authenticateJWT } from "./middleware/auth";

const app = express();
app.use(bodyParser.json());

app.post("/score/update", authenticateJWT, ScoreController.updateScore);
app.get("/score/top", ScoreController.getTopScores);

export default app;
