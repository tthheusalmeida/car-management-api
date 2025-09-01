import { Driver } from "../models/driver.model";
import { randomUUID } from "crypto";

class DriversService {
  private data: Map<string, Driver>;

  constructor(payload: Map<string, Driver> = new Map<string, Driver>()) {
    this.data = payload;
  }

  create(payload: Omit<Driver, "id">) {
    const id = randomUUID();

    const template: Omit<Driver, "id"> = { name: "" };
    const missingKeys = Object.keys(template).filter(
      (key) => !payload[key as keyof Omit<Driver, "id">],
    );

    if (missingKeys.length) {
      throw new Error(`Missing keys: ${missingKeys.join(", ")}`);
    }

    const driver: Driver = { id, ...payload };
    this.data.set(id, driver);

    return driver;
  }

  list() {
    let result = Array.from(this.data.values());

    return result;
  }

  getById(id: string) {
    return this.data.get(id);
  }

  update(id: string, payload: Partial<Omit<Driver, "id">>) {
    const driver = this.data.get(id);
    if (!driver) {
      return undefined;
    }

    const updated = { ...driver, ...payload };
    this.data.set(id, updated);

    return updated;
  }

  remove(id: string) {
    return this.data.delete(id);
  }
}
export default DriversService;
