import { Request, Response } from "express";
import { scoreService } from "../services/ScoreService";

export class ScoreController {
  static async updateScore(req: Request, res: Response) {
    const { userId, increment } = req.body;
    if (!userId || !increment) return res.status(400).json({ error: "Invalid input" });

    try {
      const updated = await scoreService.addScore(userId, increment);
      res.json({ success: true, newScore: updated.score });
    } catch (err) {
      res.status(500).json({ error: "Internal server error" });
    }
  }

  static async getTopScores(req: Request, res: Response) {
    const limit = parseInt(req.query.limit as string) || 10;
    const top = await scoreService.topScores(limit);
    res.json(top);
  }
}
