import { Request, Response, NextFunction } from "express";
import CarsService from "../services/cars.service";
import { BaseController } from "./base";
import { Car } from "../models/car.model";
import { CARS } from "../mock/cars";
import { STATUS_CODES } from "http";

const carsService = new CarsService(new Map(CARS));

class CarsController extends BaseController<Car> {
  protected service: CarsService = carsService;

  constructor() {
    super(carsService, "cars");
  }

  list = (req: Request, res: Response, next: NextFunction) => {
    try {
      const filter: { color?: string; brand?: string } = {
        color: req.query.color as string,
        brand: req.query.brand as string,
      };

      const cars = this.service.list(filter);
      const statusCode = 200;

      res.status(statusCode).json({
        status: STATUS_CODES[200],
        data: cars,
        meta: { total: cars.length },
      });
    } catch (err) {
      next(err);
    }
  };
}

export default new CarsController();
