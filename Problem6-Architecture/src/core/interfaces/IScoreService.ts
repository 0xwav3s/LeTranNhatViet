import { Score } from "../../domain/Score";

export interface IScoreService {
  addScore(userId: number, increment: number): Promise<Score>;
  topScores(limit?: number): Promise<Score[]>;
}
