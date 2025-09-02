import { Usage } from "../models/usage.model";

export const USAGES: Map<string, Usage> = new Map([
  [
    "a1b2c3d4-0000-1111-2222-abcdef123456",
    {
      id: "a1b2c3d4-0000-1111-2222-abcdef123456",
      driverId: "7e0e2245-8852-442c-9f1f-22012af36f38",
      carId: "car-1234",
      startAt: "2025-09-01T08:00:00.000Z",
      endAt: "",
      reason: "Test drive",
    },
  ],
  [
    "b2c3d4e5-1111-2222-3333-abcdef654321",
    {
      id: "b2c3d4e5-1111-2222-3333-abcdef654321",
      driverId: "7e0e2245-8852-442c-9f1f-22012af36f38",
      carId: "car-5678",
      startAt: "2025-09-01T10:00:00.000Z",
      endAt: "2025-09-01T12:00:00.000Z",
      reason: "Customer pickup",
    },
  ],
]);
