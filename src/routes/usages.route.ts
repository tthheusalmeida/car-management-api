import { Router } from "express";
import UsagesController from "../controllers/usages.controller";

const router = Router();

/**
 * @swagger
 * /usages:
 *   post:
 *     summary: Create a new car usage record
 *     tags: [Usages]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - driverId
 *               - carId
 *               - startAt
 *               - reason
 *             properties:
 *               driverId:
 *                 type: string
 *                 example: 123
 *               carId:
 *                 type: string
 *                 example: car-321
 *               startAt:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-09-01T08:00:00.000Z
 *               reason:
 *                 type: string
 *                 example: Test drive
 *     responses:
 *       201:
 *         description: Usage successfully created
 */
router.post("/", UsagesController.create);

/**
 * @swagger
 * /usages:
 *   get:
 *     summary: Get all car usage records
 *     tags: [Usages]
 *     parameters:
 *       - in: query
 *         name: driverId
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter usages by driver ID
 *       - in: query
 *         name: carId
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter usages by car ID
 *     responses:
 *       200:
 *         description: List of usages
 */
router.get("/", UsagesController.list);

/**
 * @swagger
 * /usages/{id}:
 *   get:
 *     summary: Get a usage record by ID
 *     tags: [Usages]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Usage ID
 *         example: a1b2c3d4-0000-1111-2222-abcdef123456
 *     responses:
 *       200:
 *         description: Usage found
 *       404:
 *         description: Usage not found
 */
router.get("/:id", UsagesController.getById);

/**
 * @swagger
 * /usages/{id}/finish:
 *   put:
 *     summary: Finish a car usage record by ID
 *     tags: [Usages]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Usage ID
 *         example: a1b2c3d4-0000-1111-2222-abcdef123456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - endAt
 *             properties:
 *               endAt:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-09-02T12:00:00.000Z
 *     responses:
 *       200:
 *         description: Usage successfully finished
 *       404:
 *         description: Usage not found
 */
router.put("/:id/finish", UsagesController.finish);

export default router;
