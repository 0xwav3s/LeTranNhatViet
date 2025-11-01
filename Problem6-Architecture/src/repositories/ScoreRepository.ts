import { IScoreRepository } from "../core/interfaces/IScoreRepository";
import { Score } from "../domain/Score";
import { redisClient } from "../config/redis";

export class ScoreRepository implements IScoreRepository {
  async incrementScore(userId: number, increment: number): Promise<Score> {
    const key = `user:${userId}:score`;
    const newScore = await redisClient.incrby(key, increment);
    const username = `User${userId}`; // placeholder for demo
    return new Score(userId, username, newScore);
  }

  async getTopScores(limit: number = 10): Promise<Score[]> {
    const keys = await redisClient.keys("user:*:score");
    const scores: Score[] = [];

    for (const key of keys) {
      const score = parseInt(await redisClient.get(key) || "0", 10);
      const userId = parseInt(key.split(":")[1], 10);
      scores.push(new Score(userId, `User${userId}`, score));
    }

    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, limit);
  }
}
