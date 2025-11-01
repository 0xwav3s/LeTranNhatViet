import WebSocket, { Server } from "ws";
import http from "http";
import { Score } from "../domain/Score";

export class ScoreSocket {
  private static wss: Server;

  static init(server: http.Server) {
    this.wss = new WebSocket.Server({ server, path: "/ws/score" });

    this.wss.on("connection", (ws) => {
      console.log("[WS] Client connected");
    });
  }

  static broadcast(scores: Score[]) {
    if (!this.wss) return;
    const payload = JSON.stringify(scores);
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    });
  }
}
