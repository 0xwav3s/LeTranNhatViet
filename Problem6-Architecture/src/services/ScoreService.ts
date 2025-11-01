import { IScoreService } from "../core/interfaces/IScoreService";
import { IScoreRepository } from "../core/interfaces/IScoreRepository";
import { Score } from "../domain/Score";
import { ScoreSocket } from "../ws/ScoreSocket";
import { ScoreRepository } from "../repositories/ScoreRepository";

export class ScoreService implements IScoreService {
  constructor(private repo: IScoreRepository) {}

  async addScore(userId: number, increment: number): Promise<Score> {
    const updated = await this.repo.incrementScore(userId, increment);

    // Broadcast top 10 whenever score changes
    const top10 = await this.repo.getTopScores(10);
    ScoreSocket.broadcast(top10);

    return updated;
  }

  async topScores(limit: number = 10): Promise<Score[]> {
    return this.repo.getTopScores(limit);
  }
}

export const scoreService = new ScoreService(new ScoreRepository());
