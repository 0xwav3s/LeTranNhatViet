export class Item {
  constructor(
    public id: number | null,
    public name: string,
    public description: string | null = null,
    public createdAt: Date = new Date()
  ) {}
}
