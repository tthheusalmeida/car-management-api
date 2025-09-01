import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Car Management API - Node.js v22.18.0 + Express v5.1.0",
  });
});

export default router;
