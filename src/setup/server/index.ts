import express, { Express } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec, swaggerUiOptions } from "../../config/swagger";
import { expressConfig } from "../../config/express";
import carsRoutes from "../../routes/cars.route";
import driversRoutes from "../../routes/drivers.route";
import usagesRoutes from "../../routes/usages.route";

class Server {
  private app: Express = express();

  constructor() {
    this.app.use(express.json());

    this.app.use("/api/v1/cars", carsRoutes);
    this.app.use("/api/v1/drivers", driversRoutes);
    this.app.use("/api/v1/usages", usagesRoutes);

    this.app.use(
      "/api-docs",
      swaggerUi.serve,
      swaggerUi.setup(swaggerSpec, swaggerUiOptions),
    );
  }

  start() {
    this.initServer();
  }

  public getApp() {
    return this.app;
  }

  private initServer() {
    this.app.listen(expressConfig.port, () => {
      console.log(
        `Server is running on: ${expressConfig.baseURL}:${expressConfig.port}/api/v1`,
      );
      console.log("Swagger docs on http://localhost:3000/api-docs");
    });

    this.app;
  }
}

export default Server;
