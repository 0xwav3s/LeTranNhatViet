import { Score } from "../../domain/Score";

export interface IScoreRepository {
  incrementScore(userId: number, increment: number): Promise<Score>;
  getTopScores(limit: number): Promise<Score[]>;
}
