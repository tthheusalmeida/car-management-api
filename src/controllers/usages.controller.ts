import { Request, Response, NextFunction } from "express";
import UsagesService, { UsagesServicePayload } from "../services/usage.service";
import { BaseController } from "./base";
import { Usage } from "../models/usage.model";
import { USAGES } from "../mock/usages";
import { STATUS_CODES } from "http";

const usagesService = new UsagesService(new Map(USAGES));

class UsagesController extends BaseController<Usage> {
  protected service: UsagesService = usagesService;

  constructor() {
    super(usagesService, "usages");
  }

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const driverId =
        typeof req.query.driverId === "string"
          ? req.query.driverId
          : Array.isArray(req.query.driverId)
            ? req.query.driverId[0]
            : undefined;

      const carId =
        typeof req.query.carId === "string"
          ? req.query.carId
          : Array.isArray(req.query.carId)
            ? req.query.carId[0]
            : undefined;

      const payload: UsagesServicePayload = {
        driverId: driverId as string,
        carId: carId as string,
      };

      const usages = this.service.list(payload);

      res.status(200).json({
        status: STATUS_CODES[200],
        data: usages,
        meta: { total: usages.length },
      });
    } catch (err) {
      next(err);
    }
  };

  finish = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { id } = req.params;
      const { endAt } = req.body;

      const updated = this.service.finish(id, endAt);

      res.status(200).json({
        status: STATUS_CODES[200],
        data: updated,
      });
    } catch (err) {
      next(err);
    }
  };
}

export default new UsagesController();
