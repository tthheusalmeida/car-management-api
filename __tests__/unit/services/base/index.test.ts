import { BaseService } from "../../../../src/services/base/index";

interface FakeEntity {
  id: string;
  name: string;
}

describe("BaseService", () => {
  let service: BaseService<FakeEntity>;

  beforeEach(() => {
    service = new BaseService<FakeEntity>();
  });

  it("When create entity, should generate id and persist", () => {
    const payload = { name: "Entity1" };
    const entity = service.create(payload);

    expect(entity).toHaveProperty("id");
    expect(entity.name).toBe("Entity1");
    expect(service.list()).toEqual([entity]);
  });

  it("When no entity is created, should return empty list", () => {
    expect(service.list()).toEqual([]);
  });

  it("When pass id, should get entity by id", () => {
    const entity = service.create({ name: "EntityX" });
    const found = service.getById(entity.id);

    expect(found).toEqual(entity);
  });

  it("When pass non-existent id, should return undefined", () => {
    expect(service.getById("non-existent")).toBeUndefined();
  });

  it("When update entity with valid id, should update fields", () => {
    const entity = service.create({ name: "OldName" });
    const updated = service.update(entity.id, { name: "NewName" });

    expect(updated?.name).toBe("NewName");
    expect(service.getById(entity.id)?.name).toBe("NewName");
  });

  it("When update entity with non-existent id, should return undefined", () => {
    const updated = service.update("non-existent", { name: "Nothing" });
    expect(updated).toBeUndefined();
  });

  it("When remove entity with valid id, should return true and delete it", () => {
    const entity = service.create({ name: "ToDelete" });
    const result = service.remove(entity.id);

    expect(result).toBe(true);
    expect(service.getById(entity.id)).toBeUndefined();
  });

  it("When remove entity with non-existent id, should return false", () => {
    expect(service.remove("non-existent")).toBe(false);
  });
});
