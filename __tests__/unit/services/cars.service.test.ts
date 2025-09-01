import CarsService from "../../../src/services/cars.service";
import { Car } from "../../../src/models/car.model";

describe("CarsService", () => {
  let service = new CarsService();

  beforeEach(() => {
    service = new CarsService();
  });

  it("When pass plate, brand and color, should create a car", () => {
    const payload = { plate: "ABC123", brand: "VW", color: "red" };
    const car = service.create(payload);

    expect(car).toHaveProperty("id");
    expect(car.plate).toBe("ABC123");
    expect(car.brand).toBe("VW");
    expect(car.color).toBe("red");
  });

  it("When pass plate, should throw a error with message: 'Missing keys: color, brand'", () => {
    const payload = { plate: "ABC123" } as any;

    expect(() => service.create(payload)).toThrow("Missing keys: color, brand");
  });

  it("When pass plate and brand, should throw a error with message: 'Missing keys: color'", () => {
    const payload = { plate: "ABC123", brand: "VW" } as any;

    expect(() => service.create(payload)).toThrow("Missing keys: color");
  });

  it("When add cars, should list all cars", () => {
    const car1 = service.create({ plate: "P1", brand: "VW", color: "red" });
    const car2 = service.create({ plate: "P2", brand: "Ford", color: "blue" });

    const cars = service.list();
    expect(cars.length).toBe(2);
    expect(cars).toEqual(expect.arrayContaining([car1, car2]));
  });

  it("When there is no car, should show an empty array", () => {
    const cars = service.list();
    expect(cars.length).toBe(0);
    expect(cars).toEqual(expect.arrayContaining([]));
  });

  it("When pass color or brand, should filter cars by color or brand", () => {
    const car1 = service.create({ plate: "P1", brand: "VW", color: "red" });
    const car2 = service.create({ plate: "P2", brand: "Ford", color: "blue" });

    const filtered1 = service.list({ color: "red" });
    expect(filtered1).toEqual([car1]);

    const filtered2 = service.list({ brand: "Ford" });
    expect(filtered2).toEqual([car2]);
  });

  it("When pass color and brand, should filter cars by color and brand", () => {
    service.create({ plate: "P1", brand: "VW", color: "red" });
    const car2 = service.create({ plate: "P2", brand: "Ford", color: "blue" });

    const filtered = service.list({ color: "blue", brand: "Ford" });
    expect(filtered).toEqual([car2]);
  });

  it("When pass id for 'getById' method, should get a car by id", () => {
    const car = service.create({ plate: "P1", brand: "VW", color: "red" });
    const found = service.getById(car.id);

    expect(found).toEqual(car);
  });

  it("When pass non-existent id for 'getById' method, should get 'undefined", () => {
    const found = service.getById("r@nd0m_1d");

    expect(found).toBeUndefined();
  });

  it("When pass id for 'update' method, should update a car", () => {
    const car = service.create({ plate: "P1", brand: "VW", color: "red" });
    const updated = service.update(car.id, { color: "blue" });

    expect(updated?.color).toBe("blue");
    expect(service.getById(car.id)?.color).toBe("blue");
  });

  it("When pass non-existent id for 'update' method, should not update any car", () => {
    const updated = service.update("r@nd0m_1d", { color: "blue" });

    expect(updated).toBeUndefined();
  });

  it("When pass id for 'remove' method, should remove a car", () => {
    const car = service.create({ plate: "P1", brand: "VW", color: "red" });
    const deleted = service.remove(car.id);

    expect(deleted).toBe(true);
    expect(service.getById(car.id)).toBeUndefined();
  });

  it("When pass non-existent id for 'remove' method, should return false because this car does not exist", () => {
    expect(service.remove("r@nd0m_1d")).toBeFalsy();
  });

  it("When updating or deleting non-existent car, should return undefined ", () => {
    expect(service.update("not-exist", { color: "blue" })).toBeUndefined();
    expect(service.remove("not-exist")).toBe(false);
  });
});
