import { Driver } from "../models/driver.model";
import { BaseService } from "./base";

class DriversService extends BaseService<Driver> {
  create(payload: Omit<Driver, "id">): Driver {
    if (!payload.name || payload.name.trim() === "") {
      throw new Error("Missing key: name");
    }
    return super.create(payload);
  }

  list(filter?: Partial<Driver>): Driver[] {
    const allDrivers = super.list();

    if (!filter) {
      return allDrivers;
    }

    return allDrivers.filter((driver) =>
      Object.entries(filter).every(
        ([key, value]) => driver[key as keyof Driver] === value,
      ),
    );
  }
}

export default DriversService;
