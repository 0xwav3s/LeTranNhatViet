# 🧩 Crude Server — Express + TypeScript + OOP Architecture

A simple but production-grade backend project built with **Express**, **TypeScript**, and **SQLite**, following **OOP**, **SOLID**, and **Design Pattern** principles.

This project demonstrates:
- ✅ Layered architecture (Controller → Service → Repository → DB)
- ✅ Dependency Injection & Factory Pattern
- ✅ Repository Pattern for data abstraction
- ✅ TypeScript for type-safety and maintainability

---

## 📁 Project Structure

```
crude-server/
├── package.json
├── tsconfig.json
├── README.md
├── data.db
└── src/
    ├── server.ts
    ├── app.ts
    ├── config/
    │   └── dbFactory.ts
    ├── core/
    │   └── interfaces/
    │       ├── IDatabase.ts
    │       ├── IRepository.ts
    │       └── IItemService.ts
    ├── domain/
    │   └── Item.ts
    ├── database/
    │   └── ItemRepository.ts
    ├── services/
    │   └── ItemService.ts
    ├── controllers/
    │   └── ItemController.ts
    └── routes/
        └── itemRoutes.ts
```

---

## ⚙️ Requirements

- **Node.js** ≥ 18  
- **npm** ≥ 9  
- **SQLite** (included via `sqlite3` package)

---

## 🚀 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/0xwav3s/LeTranNhatViet
cd Problem5-CrudeServer
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Run in development mode (hot reload)
```bash
npm run dev
```

### 4️⃣ Build and run production
```bash
npm run build
npm start
```

---

## 🌐 API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST`   | `/items` | Create a new item |
| `GET`    | `/items` | List all items (optional query filter `?q=keyword`) |
| `GET`    | `/items/:id` | Get a single item by ID |
| `PUT`    | `/items/:id` | Update item details |
| `DELETE` | `/items/:id` | Delete item by ID |

---

## 🧪 Example Usage

### ➕ Create an Item
```bash
curl -X POST http://localhost:3000/items   -H "Content-Type: application/json"   -d '{"name": "MacBook Pro", "description": "Laptop for development"}'
```

### 📋 List Items
```bash
curl http://localhost:3000/items
```

### 🔍 Filter Items
```bash
curl http://localhost:3000/items?q=Mac
```

### 🧾 Get Item by ID
```bash
curl http://localhost:3000/items/1
```

### ✏️ Update an Item
```bash
curl -X PUT http://localhost:3000/items/1   -H "Content-Type: application/json"   -d '{"description": "Updated description"}'
```

### ❌ Delete an Item
```bash
curl -X DELETE http://localhost:3000/items/1
```

---

## 🧠 Architecture Overview

### Layers & Patterns

| Layer | Description | Design Pattern |
|--------|-------------|----------------|
| **Controller** | Handles HTTP logic | Controller Pattern |
| **Service** | Contains business logic | Service Layer Pattern |
| **Repository** | Handles database operations | Repository Pattern |
| **Database Factory** | Creates and configures DB connection | Factory Pattern |
| **Dependency Flow** | Controller → Service → Repository → DB | Dependency Injection |

### Benefits:
- 🧩 High cohesion, low coupling (SOLID)
- 🔄 Easy to unit test (mock repositories)
- ⚙️ Easily replace database (e.g. PostgreSQL)
- 💼 Enterprise-ready architecture

---

## 🧰 Development Commands

| Command | Description |
|----------|-------------|
| `npm run dev` | Run in development mode (with hot reload) |
| `npm run build` | Compile TypeScript → JavaScript |
| `npm start` | Run compiled code (production mode) |
| `npm test` | (optional) Run Jest tests if configured |

---

## 🧩 Example .env (Optional)
```
PORT=3000
DATABASE_URL=sqlite://./data.db
NODE_ENV=development
```

---

## 👨‍💻 Author
**Le Viet**  
Backend Developer — Express / Go / TypeScript / OOP Architect

---

## 📜 License
MIT License — Feel free to use and modify for personal or commercial projects.
