import { randomUUID } from "crypto";
import { IBaseService } from "./IBaseService";

export class BaseService<T extends { id: string }> implements IBaseService<T> {
  protected data: Map<string, T>;

  constructor(initialData: Map<string, T> = new Map()) {
    this.data = initialData;
  }

  create(payload: Omit<T, "id">): T {
    const id = randomUUID();
    const entity = { id, ...payload } as T;
    this.data.set(id, entity);
    return entity;
  }

  list(): T[] {
    return Array.from(this.data.values());
  }

  getById(id: string): T | undefined {
    return this.data.get(id);
  }

  update(id: string, payload: Partial<Omit<T, "id">>): T | undefined {
    const current = this.data.get(id);
    if (!current) return undefined;

    const updated = { ...current, ...payload } as T;
    this.data.set(id, updated);
    return updated;
  }

  remove(id: string): boolean {
    return this.data.delete(id);
  }
}
