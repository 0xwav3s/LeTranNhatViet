import { Database } from "sqlite";

export interface IDatabase {
    connect(): Promise<Database>;
}
