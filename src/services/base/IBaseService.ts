export interface IBaseService<T> {
  create(payload: Omit<T, "id">): T;
  list(): T[];
  getById(id: string): T | undefined;
  update(id: string, payload: Partial<Omit<T, "id">>): T | undefined;
  remove(id: string): boolean;
}
