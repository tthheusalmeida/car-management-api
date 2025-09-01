import DriversService from "../services/drivers.service";
import { BaseController } from "./base";
import { DRIVERS } from "../mock/drivers";

const driversService = new DriversService(new Map(DRIVERS));

class DriversController extends BaseController<any> {
  constructor() {
    super(driversService, "drivers");
  }
}

export default new DriversController();
