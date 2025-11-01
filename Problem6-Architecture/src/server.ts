import app from "./app";
import { ScoreSocket } from "./ws/ScoreSocket";

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`[INFO] Server running at http://localhost:${PORT}`);
});

// Start WebSocket server
ScoreSocket.init(server);
