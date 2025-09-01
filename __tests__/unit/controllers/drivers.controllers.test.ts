import DriversController from "../../../src/controllers/drivers.controller";
import { DRIVERS } from "../../../src/mock/drivers";

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.location = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext = jest.fn();

describe("DriversController", () => {
  let res: any;

  beforeEach(() => {
    res = mockResponse();
    mockNext.mockClear();
  });

  it("When call 'create' method, should create a new driver", () => {
    const req: any = { body: { name: "N1" } };

    DriversController.create(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Created",
        data: expect.objectContaining({
          name: "N1",
          id: expect.any(String),
        }),
      }),
    );
  });

  it("When call 'create' method missing params, should not create a new driver", () => {
    const req: any = { body: { plate: "XYZ123", a: "a" } };

    DriversController.create(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();
    const err = mockNext.mock.calls[0][0];
    expect(err).toBeInstanceOf(Error);
    expect(err.message).toMatch("Missing key: name");
  });

  it("When call 'list' method, should return all drivers", () => {
    const req: any = { query: {} };

    DriversController.list(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.any(Array),
        meta: expect.objectContaining({ total: expect.any(Number) }),
      }),
    );
  });

  it("When call 'list' method with name, should return all drivers with that name", () => {
    const req: any = { query: { name: "N1" } };

    DriversController.list(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.arrayContaining([expect.objectContaining({ name: "N1" })]),
        meta: expect.objectContaining({ total: expect.any(Number) }),
      }),
    );

    const data = res.json.mock.calls[0][0].data;
    expect(data.every((d: any) => d.name === "N1")).toBe(true);
  });

  it("When call 'getById' method, should return driver when exists", () => {
    const driverId = Array.from(new Map(DRIVERS).keys())[0];
    const req: any = { params: { id: driverId } };

    DriversController.getById(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.objectContaining({ id: driverId }),
      }),
    );
  });

  it("When call 'getById' method with non-existent id, should return 404 when driver not found", () => {
    const req: any = { params: { id: "non-existent-id" } };

    DriversController.getById(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Not Found",
        message: "driver not found",
      }),
    );
  });

  it("When call 'remove' method, should delete driver", () => {
    const driverId = Array.from(new Map(DRIVERS).keys())[0];
    const req: any = { params: { id: driverId } };

    DriversController.remove(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalled();
  });

  it("When call 'remove' method with non-existent id, should return 404 when driver not found", () => {
    const req: any = { params: { id: "non-existent-id" } };

    DriversController.remove(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Not Found",
        message: "driver not found",
      }),
    );
  });
});
