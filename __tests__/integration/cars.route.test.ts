import { Car } from "../../src/models/car.model";

describe("Cars API Integration Tests", () => {
  let createdCar: Car;
  const url = "http://localhost:3000/api/v1/cars";

  it("POST /cars - should create a new car", async () => {
    const payload = { plate: "XYZ123", brand: "VW", color: "red" };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(201);
    expect(res.headers.get("location")).toMatch(/\/cars\/.+/);

    const data = await res.json();
    expect(data.data).toMatchObject(payload);
    expect(data.data.id).toBeDefined();

    createdCar = data.data;
  });

  it("GET /cars - should list cars", async () => {
    const res = await fetch(url);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data.data)).toBe(true);
    expect(data.meta.total).toBeGreaterThan(0);
  });

  it("GET /cars/:id - should get car by id", async () => {
    const res = await fetch(`${url}/${createdCar.id}`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.data.id).toBe(createdCar.id);
  });

  it("PUT /cars/:id - should update car", async () => {
    const payload = { color: "blue" };
    const res = await fetch(`${url}/${createdCar.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.data.color).toBe("blue");
  });

  it("DELETE /cars/:id - should delete car", async () => {
    const res = await fetch(`${url}/${createdCar.id}`, { method: "DELETE" });
    expect(res.status).toBe(204);
  });

  it("GET /cars/:id - should return 404 after delete", async () => {
    const res = await fetch(`${url}/${createdCar.id}`);
    expect(res.status).toBe(404);
  });
});
