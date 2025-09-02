import { Router } from "express";
import CarsController from "../controllers/cars.controller";

const router = Router();

/**
 * @swagger
 * /cars:
 *   post:
 *     summary: Create a new car
 *     tags: [Cars]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - plate
 *               - color
 *               - brand
 *             properties:
 *               plate:
 *                 type: string
 *                 example: LSN4149
 *               color:
 *                 type: string
 *                 example: red
 *               brand:
 *                 type: string
 *                 example: volkswagen
 *     responses:
 *       201:
 *         description: Car successfully created
 */
router.post("/", CarsController.create);

/**
 * @swagger
 * /cars:
 *   get:
 *     summary: Get all cars
 *     tags: [Cars]
 *     responses:
 *       200:
 *         description: List of cars
 */
router.get("/", CarsController.list);

/**
 * @swagger
 * /cars/{id}:
 *   get:
 *     summary: Get a car by ID
 *     tags: [Cars]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Car ID
 *         example: 83f51661-1899-47d2-9eb9-137e589ce832
 *     responses:
 *       200:
 *         description: Car found
 *       404:
 *         description: Car not found
 */
router.get("/:id", CarsController.getById);

/**
 * @swagger
 * /cars/{id}:
 *   put:
 *     summary: Update a car by ID
 *     tags: [Cars]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Car ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plate:
 *                 type: string
 *                 example: LSN4149
 *               color:
 *                 type: string
 *                 example: blue
 *               brand:
 *                 type: string
 *                 example: toyota
 *     responses:
 *       200:
 *         description: Car successfully updated
 *       404:
 *         description: Car not found
 */
router.put("/:id", CarsController.update);

/**
 * @swagger
 * /cars/{id}:
 *   delete:
 *     summary: Delete a car by ID
 *     tags: [Cars]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Car ID
 *     responses:
 *       204:
 *         description: Car successfully deleted
 *       404:
 *         description: Car not found
 */
router.delete("/:id", CarsController.remove);

export default router;
