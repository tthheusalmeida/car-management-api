import { Request, Response, NextFunction } from "express";
import service from "../services/drivers.service";
import { STATUS_CODES } from "http";
import { DRIVERS } from "../mock/drivers";

const DriversService = new service(new Map(DRIVERS));

class DriversController {
  static create(req: Request, res: Response, next: NextFunction) {
    try {
      const newDriver = DriversService.create(req.body);
      const statusCode = 201;

      res.status(statusCode).location(`/drivers/${newDriver.id}`).json({
        status: STATUS_CODES[statusCode],
        data: newDriver,
      });
    } catch (err) {
      next(err);
    }
  }

  static list(req: Request, res: Response, next: NextFunction) {
    try {
      const drivers = DriversService.list();
      const statusCode = 200;

      res.status(statusCode).json({
        status: STATUS_CODES[statusCode],
        data: drivers,
        meta: {
          total: drivers.length,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  static getById(req: Request, res: Response, next: NextFunction) {
    try {
      const driver = DriversService.getById(req.params.id);
      let statusCode;

      if (!driver) {
        statusCode = 404;
        return res.status(statusCode).json({
          status: STATUS_CODES[statusCode],
          message: "Driver not found",
        });
      }
      statusCode = 200;
      res.status(statusCode).json({
        status: STATUS_CODES[statusCode],
        data: driver,
      });
    } catch (err) {
      next(err);
    }
  }

  static update(req: Request, res: Response, next: NextFunction) {
    try {
      const driver = DriversService.update(req.params.id, req.body);
      let statusCode;

      if (!driver) {
        statusCode = 404;
        return res.status(statusCode).json({
          status: STATUS_CODES[statusCode],
          message: "Driver not found",
        });
      }
      statusCode = 200;
      res.status(statusCode).json({
        status: STATUS_CODES[statusCode],
        data: driver,
      });
    } catch (err) {
      next(err);
    }
  }

  static remove(req: Request, res: Response, next: NextFunction) {
    try {
      const ok = DriversService.remove(req.params.id);
      let statusCode;

      if (!ok) {
        statusCode = 404;
        return res.status(404).json({
          status: STATUS_CODES[statusCode],
          message: "Driver not found",
        });
      }
      statusCode = 204;
      res.status(statusCode).send();
    } catch (err) {
      next(err);
    }
  }
}

export default DriversController;
