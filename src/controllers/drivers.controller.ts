import { Request, Response, NextFunction } from "express";
import DriversService from "../services/drivers.service";
import { BaseController } from "./base";
import { DRIVERS } from "../mock/drivers";
import { STATUS_CODES } from "http";

const driversService = new DriversService(new Map(DRIVERS));

class DriversController extends BaseController<any> {
  constructor() {
    super(driversService, "drivers");
  }

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { name } = req.query;
      const allDrivers = this.service.list();
      const entities = name
        ? allDrivers.filter((d) => d.name === name)
        : allDrivers;
      res.status(200).json({
        status: STATUS_CODES[200],
        data: entities,
        meta: { total: entities.length },
      });
    } catch (err) {
      next(err);
    }
  };
}

export default new DriversController();
