# Scoreboard API Module Specification

## 1. Overview
**Module Name:** ScoreboardService  
**Purpose:** Provide a backend API module to maintain a live top-10 user scoreboard, supporting secure updates, retrieval, and real-time broadcasting.

**Technologies:** Node.js, Express, TypeScript, Redis, WebSocket, JWT

---

## 2. Functional Requirements

1. **Update User Score**
   - POST `/score/update`
   - Validates JWT and action
   - Atomically increments user score
   - Broadcasts updated top-10 leaderboard

2. **Retrieve Top Scores**
   - GET `/score/top`
   - Returns top N scores (default 10)

3. **Real-Time Scoreboard**
   - WebSocket `/ws/score`
   - Event: `scoreboard_update`
   - Payload: top 10 scores

---

## 3. Non-Functional Requirements
- **Performance:** Low latency updates (<100ms)
- **Scalability:** Multi-user, multi-instance support
- **Consistency:** Atomic score updates
- **Security:** JWT authentication, action validation
- **Extensibility:** Add metrics, filters, or top-N variations

---

## 4. Data Model
| Field       | Type    | Description                      |
|------------|---------|----------------------------------|
| userId     | number  | Unique user identifier           |
| username   | string  | Display name                     |
| score      | number  | Total score                      |
| createdAt  | Date    | Timestamp of creation            |
| updatedAt  | Date    | Timestamp of last update         |

---

## 5. API Specification

### POST `/score/update`
**Request:**
```json
{
  "userId": 123,
  "increment": 10,
  "actionId": "abc123"
}
```
**Response:**
```json
{
  "success": true,
  "newScore": 1050
}
```
**Errors:**
- 401 Unauthorized
- 400 Bad Request
- 500 Internal Server Error

### GET `/score/top`
**Query Parameters:** `limit` (optional, default 10)
**Response:**
```json
[
  { "userId": 1, "username": "Alice", "score": 1500 },
  { "userId": 2, "username": "Bob", "score": 1420 }
]
```

### WebSocket `/ws/score`
**Event Name:** `scoreboard_update`  
**Payload:** Top 10 scores  
**Trigger:** Whenever leaderboard changes

---

## 6. Execution Flow
```mermaid
flowchart TD
    A[User completes action] --> B[Client sends POST /score/update]
    B --> C[API Server: Validate JWT & action]
    C --> D[Database/Redis: Increment user score atomically]
    D --> E[Compute Top 10 Scores]
    E --> F[Broadcast Top 10 via WebSocket]
    F --> G[Clients receive updated leaderboard]
    C --> H[Invalid JWT or action?]
    H --> I[Return 401/403 error]
```

---

## 7. Security Considerations
- JWT authentication
- Action validation
- Rate limiting
- Atomic updates using Redis or database transactions
- Input validation

---

## 8. Suggested Improvements
1. Redis caching for top-10 leaderboard
2. Pub/Sub for multi-instance servers
3. Audit logging for score changes
4. Replay protection for action IDs
5. Metrics for leaderboard update frequency and latency
6. Unit and integration testing

---

## 9. Deployment & Running
```bash
npm install
npm run dev    # development
npm run build  # build production
npm start      # start production server
```
WebSocket clients connect to `ws://<server>:<port>/ws/score`

---

## 10. Postman Collection
- Contains ready-to-test endpoints:
  - POST `/score/update`
  - GET `/score/top`
- Include JWT token in Authorization header
- Import the JSON file `scoreboard_postman_collection.json` into Postman