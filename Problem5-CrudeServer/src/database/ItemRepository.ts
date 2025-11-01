import { Database } from "sqlite";
import { IRepository } from "../core/interfaces/IRepository.js";
import { Item } from "../domain/Item.js";

export class ItemRepository implements IRepository<Item> {
    constructor(private db: Database) { }

    async create(entity: Item): Promise<Item> {
        const result = await this.db.run(
            "INSERT INTO items (name, description) VALUES (?, ?)",
            entity.name,
            entity.description
        );
        return new Item(result.lastID!, entity.name, entity.description);
    }

    async findAll(filter?: string): Promise<Item[]> {
        const query = filter
            ? "SELECT * FROM items WHERE name LIKE ?"
            : "SELECT * FROM items";
        const params = filter ? [`%${filter}%`] : [];
        const rows = await this.db.all(query, params);
        return rows.map(
            (r: any) => new Item(r.id, r.name, r.description, new Date(r.created_at))
        );
    }

    async findById(id: number): Promise<Item | null> {
        const row = await this.db.get("SELECT * FROM items WHERE id = ?", id);
        return row
            ? new Item(row.id, row.name, row.description, new Date(row.created_at))
            : null;
    }

    async update(id: number, entity: Partial<Item>): Promise<Item | null> {
        const old = await this.findById(id);
        if (!old) return null;
        const newName = entity.name ?? old.name;
        const newDesc = entity.description ?? old.description;
        await this.db.run(
            "UPDATE items SET name = ?, description = ? WHERE id = ?",
            newName,
            newDesc,
            id
        );
        return this.findById(id);
    }

    async delete(id: number): Promise<void> {
        await this.db.run("DELETE FROM items WHERE id = ?", id);
    }
}
