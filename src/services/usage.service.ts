import { Usage } from "../models/usage.model";
import { BaseService } from "./base";

export interface UsagesServicePayload {
  driverId?: string;
  carId?: string;
}

const isEntityBusy = (
  data: Map<string, Usage>,
  id: string,
  key: keyof Usage,
) => {
  return Array.from(data.values()).some((u) => u[key] === id && !u.endAt);
};

const isDriverBusy = (data: Map<string, Usage>, driverId: string) =>
  isEntityBusy(data, driverId, "driverId");

const isCarBusy = (data: Map<string, Usage>, carId: string) =>
  isEntityBusy(data, carId, "carId");

class UsagesService extends BaseService<Usage> {
  create(payload: Omit<Usage, "id" | "endAt">): Usage {
    const { driverId, carId, startAt, reason } = payload;

    if (!driverId || !carId || !startAt || !reason) {
      throw new Error("Missing required fields");
    }

    if (isDriverBusy(this.data, driverId)) {
      throw new Error("Driver is already using another car");
    }

    if (isCarBusy(this.data, carId)) {
      throw new Error("Car is already in use");
    }

    return super.create({ ...payload, endAt: "" });
  }

  finish(id: string, endAt: string): Usage {
    const usage = this.data.get(id);

    if (!usage) {
      throw new Error("Usage not found");
    }
    if (usage.endAt) {
      throw new Error("Usage already finished");
    }

    const updated = { ...usage, endAt };
    this.data.set(id, updated);

    return updated;
  }

  list(filter?: UsagesServicePayload): Usage[] {
    let usages = super.list();

    if (filter?.driverId) {
      usages = usages.filter((u) => u.driverId === filter.driverId);
    }
    if (filter?.carId) {
      usages = usages.filter((u) => u.carId === filter.carId);
    }

    return usages;
  }
}

export default UsagesService;
