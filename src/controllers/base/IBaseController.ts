import { Request, Response, NextFunction } from "express";

export interface IBaseController {
  create(req: Request, res: Response, next: NextFunction): void;
  list(req: Request, res: Response, next: NextFunction): void;
  getById(req: Request, res: Response, next: NextFunction): void;
  update(req: Request, res: Response, next: NextFunction): void;
  remove(req: Request, res: Response, next: NextFunction): void;
}
