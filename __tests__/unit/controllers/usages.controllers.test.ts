import UsagesController from "../../../src/controllers/usages.controller";
import { Usage } from "../../../src/models/usage.model";
import { USAGES } from "../../../src/mock/usages";

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.location = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext = jest.fn();

describe("UsagesController", () => {
  let res: any;

  beforeEach(() => {
    res = mockResponse();
    mockNext.mockClear();
  });

  it("When call 'create' method with carId, driverId, startDate and reason, should create a new usage", () => {
    const req: any = {
      body: {
        carId: "any-car-123",
        driverId: "any-driver-123",
        startDate: "2025-09-01",
        reason: "Business trip",
      },
    };

    jest
      .spyOn(UsagesController["service"], "create")
      .mockImplementation((data: Omit<Usage, "id" | "endAt">) => {
        return {
          id: "mock-id",
          endAt: "2025-09-01T00:00:00Z",
          ...data,
        };
      });

    UsagesController.create(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Created",
        data: expect.objectContaining({
          carId: "any-car-123",
          driverId: "any-driver-123",
          startDate: "2025-09-01",
          reason: "Business trip",
          id: expect.any(String),
          endAt: "2025-09-01T00:00:00Z",
        }),
      }),
    );
  });

  it("When call 'create' method missing params, should not create a new usage", () => {
    const req: any = { body: { carId: "car-123" } };

    jest.spyOn(UsagesController["service"], "create").mockImplementation(() => {
      throw new Error("Missing keys: driverId, startDate, reason");
    });

    UsagesController.create(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();
    const err = mockNext.mock.calls[0][0];
    expect(err).toBeInstanceOf(Error);
    expect(err.message).toMatch(/Missing keys:/);
  });

  it("When call 'list' method, should return all usages", () => {
    const req: any = { query: {} };

    UsagesController.list(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.any(Array),
        meta: expect.objectContaining({ total: expect.any(Number) }),
      }),
    );
  });

  it("When call 'getById' method, should return usage when exists", () => {
    const usageId = Array.from(new Map(USAGES).keys())[0];
    const req: any = { params: { id: usageId } };

    UsagesController.getById(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.objectContaining({ id: usageId }),
      }),
    );
  });

  it("When call 'getById' method with non-existent id, should return 404", () => {
    const req: any = { params: { id: "non-existent-id" } };

    UsagesController.getById(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "Not Found",
        message: "usage not found",
      }),
    );
  });

  it("When call 'finish' method, should update usage with endAt", () => {
    const usageId = Array.from(new Map(USAGES).keys())[0];
    const req: any = {
      params: { id: usageId },
      body: { endAt: "2025-09-02" },
    };

    UsagesController.finish(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: "OK",
        data: expect.objectContaining({
          id: usageId,
          endAt: "2025-09-02",
        }),
      }),
    );
  });

  it("When call 'finish' method with non-existent id, should return 404", () => {
    const req: any = {
      params: { id: "non-existent-id" },
      body: { endAt: "2025-09-02" },
    };

    UsagesController.finish(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();

    const err = mockNext.mock.calls[0][0];
    expect(err).toBeInstanceOf(Error);
    expect(err.message).toBe("Usage not found");
  });
});
