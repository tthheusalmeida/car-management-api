import { Router } from "express";
import CarsController from "../controllers/cars.controller";

const router = Router();

router.post("/", CarsController.create);
router.get("/", CarsController.list);
router.get("/:id", CarsController.getById);
router.put("/:id", CarsController.update);
router.delete("/:id", CarsController.remove);

export default router;
