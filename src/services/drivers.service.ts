import { Driver } from "../models/driver.model";
import { BaseService } from "./base";

class DriversService extends BaseService<Driver> {
  create(payload: Omit<Driver, "id">): Driver {
    if (!payload.name || payload.name.trim() === "") {
      throw new Error("Missing key: name");
    }
    return super.create(payload);
  }
}

export default DriversService;
