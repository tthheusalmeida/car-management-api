import { Car } from "../models/car.model";
import { BaseService } from "./base";

class CarsService extends BaseService<Car> {
  create(payload: Omit<Car, "id">): Car {
    const template: Omit<Car, "id"> = { plate: "", color: "", brand: "" };
    const missingKeys = Object.keys(template).filter(
      (key) => !payload[key as keyof Omit<Car, "id">],
    );

    if (missingKeys.length) {
      throw new Error(`Missing keys: ${missingKeys.join(", ")}`);
    }

    return super.create(payload);
  }

  list(filter?: { color?: string; brand?: string }): Car[] {
    let result = super.list();

    if (filter?.color) {
      result = result.filter((c) => c.color === filter.color);
    }

    if (filter?.brand) {
      result = result.filter((c) => c.brand === filter.brand);
    }

    return result;
  }
}

export default CarsService;
