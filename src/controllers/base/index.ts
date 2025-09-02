import { Request, Response, NextFunction } from "express";
import { IBaseController } from "./IBaseController";
import { BaseService } from "../../services/base";
import { STATUS_CODES } from "http";

export class BaseController<T extends { id: string }>
  implements IBaseController
{
  protected service: BaseService<T>;
  protected resource: string;

  constructor(service: BaseService<T>, resource: string) {
    this.service = service;
    this.resource = resource;
  }

  create = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const newEntity = this.service.create(req.body);

      res
        .status(201)
        .location(`/${this.resource}/${(newEntity as any).id}`)
        .json({
          status: STATUS_CODES[201],
          data: newEntity,
        });
    } catch (err) {
      next(err);
    }
  };

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const entities = this.service.list();
      res.status(200).json({
        status: STATUS_CODES[200],
        data: entities,
        meta: { total: entities.length },
      });
    } catch (err) {
      next(err);
    }
  };

  getById = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const entity = this.service.getById(req.params.id);
      if (!entity) {
        res.status(404).json({
          status: STATUS_CODES[404],
          message: `${this.resource.slice(0, -1)} not found`,
        });
        return;
      }
      res.status(200).json({ status: STATUS_CODES[200], data: entity });
    } catch (err) {
      next(err);
    }
  };

  update = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const entity = this.service.update(req.params.id, req.body);
      if (!entity) {
        res.status(404).json({
          status: STATUS_CODES[404],
          message: `${this.resource.slice(0, -1)} not found`,
        });
        return;
      }
      res.status(200).json({ status: STATUS_CODES[200], data: entity });
    } catch (err) {
      next(err);
    }
  };

  remove = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const ok = this.service.remove(req.params.id);
      if (!ok) {
        res.status(404).json({
          status: STATUS_CODES[404],
          message: `${this.resource.slice(0, -1)} not found`,
        });
        return;
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
