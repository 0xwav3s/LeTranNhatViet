import { IItemService } from "../core/interfaces/IItemService.js";
import { IRepository } from "../core/interfaces/IRepository.js";
import { Item } from "../domain/Item.js";

export class ItemService implements IItemService {
    constructor(private repository: IRepository<Item>) { }

    async createItem(data: Partial<Item>): Promise<Item> {
        if (!data.name) throw new Error("Name is required");
        const item = new Item(null, data.name, data.description ?? null);
        return this.repository.create(item);
    }

    async listItems(filter?: string): Promise<Item[]> {
        return this.repository.findAll(filter);
    }

    async getItemById(id: number): Promise<Item | null> {
        return this.repository.findById(id);
    }

    async updateItem(id: number, data: Partial<Item>): Promise<Item | null> {
        return this.repository.update(id, data);
    }

    async deleteItem(id: number): Promise<void> {
        await this.repository.delete(id);
    }
}
