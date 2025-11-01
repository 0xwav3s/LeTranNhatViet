import { Request, Response } from "express";
import { IItemService } from "../core/interfaces/IItemService";

export class ItemController {
  constructor(private service: IItemService) {}

  create = async (req: Request, res: Response) => {
    try {
      const item = await this.service.createItem(req.body);
      res.status(201).json(item);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };

  list = async (req: Request, res: Response) => {
    const filter = req.query.q?.toString();
    const items = await this.service.listItems(filter);
    res.json(items);
  };

  get = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const item = await this.service.getItemById(id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  };

  update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const item = await this.service.updateItem(id, req.body);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  };

  delete = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await this.service.deleteItem(id);
    res.status(204).send();
  };
}
