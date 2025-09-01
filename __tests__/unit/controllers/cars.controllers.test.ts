import CarsController from "../../../src/controllers/cars.controller";
import { CARS } from "../../../src/mock/cars";

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.location = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext = jest.fn();

describe("CarsController", () => {
  let res: any;

  beforeEach(() => {
    res = mockResponse();
    mockNext.mockClear();
  });

  it("When call 'create' method, should create a new car", () => {
    const req: any = { body: { plate: "XYZ123", brand: "VW", color: "red" } };

    CarsController.create(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Created",
        data: expect.objectContaining({
          plate: "XYZ123",
          brand: "VW",
          color: "red",
          id: expect.any(String),
        }),
      }),
    );
  });

  it("When call 'create' method missing params, should not create a new car", () => {
    const req: any = { body: { plate: "XYZ123" } };

    CarsController.create(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();
    const err = mockNext.mock.calls[0][0];
    expect(err).toBeInstanceOf(Error);
    expect(err.message).toMatch("Missing keys: color, brand");
  });

  it("When call 'list' method, should return all cars", () => {
    const req: any = { query: {} };

    CarsController.list(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.any(Array),
        meta: expect.objectContaining({ total: expect.any(Number) }),
      }),
    );
  });

  it("When call 'getById' method, should return car when exists", () => {
    const carId = Array.from(new Map(CARS).keys())[0];
    const req: any = { params: { id: carId } };

    CarsController.getById(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.objectContaining({ id: carId }),
      }),
    );
  });

  it("When call 'getById' method with non-existent id, should return 404 when car not found", () => {
    const req: any = { params: { id: "non-existent-id" } };

    CarsController.getById(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Not Found",
        message: "Car not found",
      }),
    );
  });

  it("When call 'remove' method, should delete car", () => {
    const carId = Array.from(new Map(CARS).keys())[0];
    const req: any = { params: { id: carId } };

    CarsController.remove(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalled();
  });

  it("When call 'remove' method with non-existent id, should return 404 when car not found", () => {
    const req: any = { params: { id: "non-existent-id" } };

    CarsController.remove(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Not Found",
        message: "Car not found",
      }),
    );
  });
});
