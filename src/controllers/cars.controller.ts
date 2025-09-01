import { Request, Response, NextFunction } from "express";
import service from "../services/cars.service";
import { STATUS_CODES } from "http";
import { CARS } from "../mock/cars";

const CarsService = new service(new Map(CARS));

class CarsController {
  static create(req: Request, res: Response, next: NextFunction) {
    try {
      const newCar = CarsService.create(req.body);
      const statusCode = 201;

      res.status(statusCode).location(`/cars/${newCar.id}`).json({
        status: STATUS_CODES[statusCode],
        data: newCar,
      });
    } catch (err) {
      next(err);
    }
  }

  static list(req: Request, res: Response, next: NextFunction) {
    try {
      const cars = CarsService.list(req.query);
      const statusCode = 200;

      res.status(statusCode).json({
        status: STATUS_CODES[statusCode],
        data: cars,
        meta: {
          total: cars.length,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  static getById(req: Request, res: Response, next: NextFunction) {
    try {
      const car = CarsService.getById(req.params.id);
      let statusCode;

      if (!car) {
        statusCode = 404;
        return res.status(statusCode).json({
          status: STATUS_CODES[statusCode],
          message: "Car not found",
        });
      }
      statusCode = 200;
      res.status(statusCode).json({
        status: STATUS_CODES[statusCode],
        data: car,
      });
    } catch (err) {
      next(err);
    }
  }

  static update(req: Request, res: Response, next: NextFunction) {
    try {
      const car = CarsService.update(req.params.id, req.body);
      let statusCode;

      if (!car) {
        statusCode = 404;
        return res.status(statusCode).json({
          status: STATUS_CODES[statusCode],
          message: "Car not found",
        });
      }
      statusCode = 200;
      res.status(statusCode).json({
        status: STATUS_CODES[statusCode],
        data: car,
      });
    } catch (err) {
      next(err);
    }
  }

  static remove(req: Request, res: Response, next: NextFunction) {
    try {
      const ok = CarsService.remove(req.params.id);
      let statusCode;

      if (!ok) {
        statusCode = 404;
        return res.status(404).json({
          status: STATUS_CODES[statusCode],
          message: "Car not found",
        });
      }
      statusCode = 204;
      res.status(statusCode).send();
    } catch (err) {
      next(err);
    }
  }
}

export default CarsController;
