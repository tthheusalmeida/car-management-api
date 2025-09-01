import { Driver } from "../../src/models/driver.model";

describe("Drivers API Integration Tests", () => {
  let createdDriver: Driver;
  const url = "http://localhost:3000/api/v1/drivers";

  it("POST /drivers - should create a new driver", async () => {
    const payload = { name: "N1" };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(201);
    expect(res.headers.get("location")).toMatch(/\/drivers\/.+/);

    const data = await res.json();
    expect(data.data).toMatchObject(payload);
    expect(data.data.id).toBeDefined();

    createdDriver = data.data;
  });

  it("GET /drivers - should list drivers", async () => {
    const res = await fetch(url);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data.data)).toBe(true);
    expect(data.meta.total).toBeGreaterThan(0);
  });

  it("GET /drivers/:id - should get driver by id", async () => {
    const res = await fetch(`${url}/${createdDriver.id}`);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.data.id).toBe(createdDriver.id);
  });

  it("PUT /drivers/:id - should update driver", async () => {
    const payload = { color: "blue" };
    const res = await fetch(`${url}/${createdDriver.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.data.color).toBe("blue");
  });

  it("DELETE /drivers/:id - should delete driver", async () => {
    const res = await fetch(`${url}/${createdDriver.id}`, { method: "DELETE" });
    expect(res.status).toBe(204);
  });

  it("GET /drivers/:id - should return 404 after delete", async () => {
    const res = await fetch(`${url}/${createdDriver.id}`);
    expect(res.status).toBe(404);
  });
});
