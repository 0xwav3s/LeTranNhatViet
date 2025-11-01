import express from "express";
import { ItemRepository } from "../database/ItemRepository.js";
import { ItemService } from "../services/ItemService.js";
import { ItemController } from "../controllers/ItemController.js";
import { createDatabase } from "../config/dbFactory.js";

const router = express.Router();

(async () => {
  const db = await createDatabase();
  const repository = new ItemRepository(db);
  const service = new ItemService(repository);
  const controller = new ItemController(service);

  router.post("/", controller.create);
  router.get("/", controller.list);
  router.get("/:id", controller.get);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
})();

export default router;
