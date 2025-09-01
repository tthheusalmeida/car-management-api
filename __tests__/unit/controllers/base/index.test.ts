import { BaseController } from "../../../../src/controllers/base";
import { BaseService } from "../../../../src/services/base";
import { Request, Response, NextFunction } from "express";

interface FakeEntity {
  id: string;
  name: string;
}

class ErrorService extends BaseService<FakeEntity> {
  create = jest.fn(() => {
    throw new Error("fail");
  });
}

describe("BaseController", () => {
  let service: BaseService<FakeEntity>;
  let controller: BaseController<FakeEntity>;
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: jest.MockedFunction<NextFunction>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;
  let locationMock: jest.Mock;
  let sendMock: jest.Mock;

  beforeEach(() => {
    service = new BaseService<FakeEntity>();
    controller = new BaseController(service, "mocks");

    jsonMock = jest.fn();
    sendMock = jest.fn();
    locationMock = jest.fn(() => ({ json: jsonMock }));
    statusMock = jest.fn(() => ({
      json: jsonMock,
      location: locationMock,
      send: sendMock,
    }));

    res = {
      status: statusMock,
      json: jsonMock,
      location: locationMock,
      send: sendMock,
    };

    req = {};
    next = jest.fn();
  });

  it("When creating an entity, should generate id and return 201", () => {
    req.body = { name: "Entity1" };

    controller.create(req as Request, res as Response, next);

    const created = service.list()[0];
    expect(created).toHaveProperty("id");
    expect(created.name).toBe("Entity1");
    expect(statusMock).toHaveBeenCalledWith(201);
    expect(locationMock).toHaveBeenCalledWith(`/mocks/${created.id}`);
    expect(jsonMock).toHaveBeenCalledWith({ status: "Created", data: created });
  });

  it("When listing mocks, should return all mocks with 200", () => {
    const e1 = service.create({ name: "A" });
    const e2 = service.create({ name: "B" });

    controller.list(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(200);
    expect(jsonMock).toHaveBeenCalledWith({
      status: "OK",
      data: [e1, e2],
      meta: { total: 2 },
    });
  });

  it("When getting entity by existing id, should return the entity with 200", () => {
    const e = service.create({ name: "X" });
    req.params = { id: e.id };

    controller.getById(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(200);
    expect(jsonMock).toHaveBeenCalledWith({ status: "OK", data: e });
  });

  it("When getting entity by non-existent id, should return 404", () => {
    req.params = { id: "non-existent" };

    controller.getById(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(404);
    expect(jsonMock).toHaveBeenCalledWith({
      status: "Not Found",
      message: "mock not found",
    });
  });

  it("When updating an existing entity, should update and return 200", () => {
    const e = service.create({ name: "OldName" });
    req.params = { id: e.id };
    req.body = { name: "NewName" };

    controller.update(req as Request, res as Response, next);

    expect(service.getById(e.id)?.name).toBe("NewName");
    expect(statusMock).toHaveBeenCalledWith(200);
    expect(jsonMock).toHaveBeenCalledWith({
      status: "OK",
      data: service.getById(e.id),
    });
  });

  it("When updating a non-existent entity, should return 404", () => {
    req.params = { id: "non-existent" };
    req.body = { name: "NewName" };

    controller.update(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(404);
    expect(jsonMock).toHaveBeenCalledWith({
      status: "Not Found",
      message: "mock not found",
    });
  });

  it("When removing an existing entity, should return 204", () => {
    const e = service.create({ name: "ToDelete" });
    req.params = { id: e.id };

    controller.remove(req as Request, res as Response, next);

    expect(service.getById(e.id)).toBeUndefined();
    expect(sendMock).toHaveBeenCalled();
  });

  it("When removing a non-existent entity, should return 404", () => {
    req.params = { id: "non-existent" };

    controller.remove(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(404);
    expect(jsonMock).toHaveBeenCalledWith({
      status: "Not Found",
      message: "mock not found",
    });
  });

  it("When create throws an error, should call next", () => {
    const errorService = new ErrorService();
    const errorController = new BaseController(errorService, "mocks");
    req.body = { name: "Test" };

    errorController.create(req as Request, res as Response, next);

    expect(next).toHaveBeenCalled();
  });
});
