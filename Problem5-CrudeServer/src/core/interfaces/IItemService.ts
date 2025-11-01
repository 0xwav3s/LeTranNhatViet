import { Item } from "../../domain/Item.js";

export interface IItemService {
  createItem(data: Partial<Item>): Promise<Item>;
  listItems(filter?: string): Promise<Item[]>;
  getItemById(id: number): Promise<Item | null>;
  updateItem(id: number, data: Partial<Item>): Promise<Item | null>;
  deleteItem(id: number): Promise<void>;
}
