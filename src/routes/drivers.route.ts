import { Router } from "express";
import DriversController from "../controllers/drivers.controller";

const router = Router();

/**
 * @swagger
 * /drivers:
 *   post:
 *     summary: Create a new driver
 *     tags: [Drivers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Martin
 *     responses:
 *       201:
 *         description: Driver successfully created
 */
router.post("/", DriversController.create);

/**
 * @swagger
 * /drivers:
 *   get:
 *     summary: Get all drivers
 *     tags: [Drivers]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter drivers by name
 *         example: Martijn Gerard Garritsen
 *     responses:
 *       200:
 *         description: List of drivers
 */
router.get("/", DriversController.list);

/**
 * @swagger
 * /drivers/{id}:
 *   get:
 *     summary: Get a driver by ID
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Driver ID
 *         example: 7e0e2245-8852-442c-9f1f-22012af36f38
 *     responses:
 *       200:
 *         description: Driver found
 *       404:
 *         description: Driver not found
 */
router.get("/:id", DriversController.getById);

/**
 * @swagger
 * /drivers/{id}:
 *   put:
 *     summary: Update a driver by ID
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Driver ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Ahh um teste
 *     responses:
 *       200:
 *         description: Driver successfully updated
 *       404:
 *         description: Driver not found
 */
router.put("/:id", DriversController.update);

/**
 * @swagger
 * /drivers/{id}:
 *   delete:
 *     summary: Delete a driver by ID
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Driver ID
 *     responses:
 *       204:
 *         description: Driver successfully deleted
 *       404:
 *         description: Driver not found
 */
router.delete("/:id", DriversController.remove);

export default router;
