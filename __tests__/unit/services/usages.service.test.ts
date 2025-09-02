import UsagesService from "../../../src/services/usage.service";

describe("UsagesService", () => {
  let service = new UsagesService();
  let usageId: string;

  it("When pass driverId, carId, startAt and reason, should create a new usage", () => {
    const usage = service.create({
      driverId: "d1",
      carId: "c1",
      startAt: new Date().toISOString(),
      reason: "Test drive",
    });
    usageId = usage.id;

    expect(usage).toEqual(
      expect.objectContaining({
        driverId: "d1",
        carId: "c1",
        reason: "Test drive",
        endAt: "",
        id: expect.any(String),
      }),
    );
  });

  it("When passes a driverId already in use, should not allow driver to use another car at same time", () => {
    expect(() =>
      service.create({
        driverId: "d1",
        carId: "c2",
        startAt: new Date().toISOString(),
        reason: "Another drive",
      }),
    ).toThrow("Driver is already using another car");
  });

  it("When passes a carId already in use, should not allow another driver to use the same car at same time", () => {
    expect(() =>
      service.create({
        driverId: "d2",
        carId: "c1",
        startAt: new Date().toISOString(),
        reason: "Another driver",
      }),
    ).toThrow("Car is already in use");
  });

  it("When call 'finish' method with an usageId, should finish usage", () => {
    const finished = service.finish(usageId, new Date().toISOString());
    expect(finished.endAt).not.toBe("");
  });

  it("When call 'finish' with non-existent id, should not finish a usage that does not exist", () => {
    expect(() =>
      service.finish("non-existent-id", new Date().toISOString()),
    ).toThrow("Usage not found");
  });

  it("When call 'finish' with existent usageId and endAt that already finish, should not finish", () => {
    expect(() => service.finish(usageId, new Date().toISOString())).toThrow(
      "Usage already finished",
    );
  });

  it("When call 'list' with driverId, should list usages filtered by driverId", () => {
    const usages = service.list({ driverId: "d1" });
    expect(usages.every((u) => u.driverId === "d1")).toBe(true);
  });

  it("When call 'list' with carId, should list usages filtered by carId", () => {
    const usages = service.list({ carId: "c1" });
    expect(usages.every((u) => u.carId === "c1")).toBe(true);
  });
});
