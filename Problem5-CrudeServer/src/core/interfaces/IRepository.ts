export interface IRepository<T> {
    create(entity: T): Promise<T>;
    findAll(filter?: string): Promise<T[]>;
    findById(id: number): Promise<T | null>;
    update(id: number, entity: Partial<T>): Promise<T | null>;
    delete(id: number): Promise<void>;
}
