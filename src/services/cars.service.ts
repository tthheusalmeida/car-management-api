import { futimesSync } from "fs";
import { Car } from "../models/car.model";
import { randomUUID } from "crypto";

class CarsService {
  private data: Map<string, Car>;

  constructor(payload: Map<string, Car> = new Map<string, Car>()) {
    this.data = payload;
  }

  create(payload: Omit<Car, "id">) {
    const id = randomUUID();

    const template: Omit<Car, "id"> = { plate: "", color: "", brand: "" };
    const missingKeys = Object.keys(template).filter(
      (key) => !payload[key as keyof Omit<Car, "id">],
    );

    if (missingKeys.length) {
      throw new Error(`Missing keys: ${missingKeys.join(", ")}`);
    }

    const car: Car = { id, ...payload };
    this.data.set(id, car);

    return car;
  }

  list(filter?: any) {
    let result = Array.from(this.data.values());

    if (filter?.color) {
      result = result.filter((c) => c.color === filter.color);
    }

    if (filter?.brand) {
      result = result.filter((c) => c.brand === filter.brand);
    }

    return result;
  }

  getById(id: string) {
    return this.data.get(id);
  }

  update(id: string, payload: Partial<Omit<Car, "id">>) {
    const car = this.data.get(id);
    if (!car) {
      return undefined;
    }

    const updated = { ...car, ...payload };
    this.data.set(id, updated);

    return updated;
  }

  remove(id: string) {
    return this.data.delete(id);
  }
}
export default CarsService;
