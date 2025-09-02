import { Router } from "express";
import UsagesController from "../controllers/usages.controller";

const router = Router();

router.post("/", UsagesController.create);
router.get("/", UsagesController.list);
router.get("/:id", UsagesController.getById);
router.put("/:id/finish", UsagesController.finish);

export default router;
