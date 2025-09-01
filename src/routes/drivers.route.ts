import { Router } from "express";
import DriversController from "../controllers/drivers.controller";

const router = Router();

router.post("/", DriversController.create);
router.get("/", DriversController.list);
router.get("/:id", DriversController.getById);
router.put("/:id", DriversController.update);
router.delete("/:id", DriversController.remove);

export default router;
