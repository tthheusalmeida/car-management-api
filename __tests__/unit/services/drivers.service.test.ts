import DriversService from "../../../src/services/drivers.service";

describe("DriversService", () => {
  let service = new DriversService();

  beforeEach(() => {
    service = new DriversService();
  });

  it("When pass name, should create a driver", () => {
    const payload = { name: "N1" };
    const driver = service.create(payload);

    expect(driver).toHaveProperty("id");
    expect(driver.name).toBe("N1");
  });

  it("When pass empty object, should throw a error with message: 'Missing key: name'", () => {
    const payload = {} as any;

    expect(() => service.create(payload)).toThrow("Missing key: name");
  });

  it("When there is a drivers, should list all drivers", () => {
    const driver1 = service.create({ name: "N1" });
    const driver2 = service.create({ name: "N2" });

    const drivers = service.list();
    expect(drivers.length).toBe(2);
    expect(drivers).toEqual(expect.arrayContaining([driver1, driver2]));
  });

  it("When there is no driver, should show an empty array", () => {
    const drivers = service.list();
    expect(drivers.length).toBe(0);
    expect(drivers).toEqual(expect.arrayContaining([]));
  });

  it("When there is a drivers, should list drivers by name", () => {
    const driver1 = service.create({ name: "N1" });
    const driver2 = service.create({ name: "N2" });
    const driver3 = service.create({ name: "N2" });

    const drivers = service.list({ name: "N2" });
    expect(drivers.length).toBe(2);
    expect(drivers).toEqual(expect.arrayContaining([driver2, driver3]));
  });

  it("When pass id for 'getById' method, should get a driver by id", () => {
    const driver = service.create({ name: "N1" });
    const found = service.getById(driver.id);

    expect(found).toEqual(driver);
    expect(found!.name).toBe("N1");
  });

  it("When pass non-existent id for 'getById' method, should get 'undefined", () => {
    const found = service.getById("r@nd0m_1d");

    expect(found).toBeUndefined();
  });

  it("When pass id for 'update' method, should update a driver", () => {
    const driver = service.create({ name: "N1" });
    const updated = service.update(driver.id, { name: "N2" });

    expect(updated?.name).toBe("N2");
    expect(service.getById(driver.id)?.name).toBe("N2");
  });

  it("When pass non-existent id for 'update' method, should not update any driver", () => {
    const updated = service.update("r@nd0m_1d", { name: "N2" });

    expect(updated).toBeUndefined();
  });

  it("When pass id for 'remove' method, should remove a driver", () => {
    const driver = service.create({ name: "N1" });
    const deleted = service.remove(driver.id);

    expect(deleted).toBe(true);
    expect(service.getById(driver.id)).toBeUndefined();
  });

  it("When pass non-existent id for 'remove' method, should return false because this driver does not exist", () => {
    expect(service.remove("r@nd0m_1d")).toBeFalsy();
  });

  it("When updating or deleting non-existent driver, should return undefined ", () => {
    expect(service.update("not-exist", { name: "N!" })).toBeUndefined();
    expect(service.remove("not-exist")).toBe(false);
  });
});
