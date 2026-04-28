import { db } from "../db";
import { buses, routes, routeStops, liveLocations } from "../db/schema";
import { eq, like, or, and } from "drizzle-orm";
import { demoService } from "./demo.service";

export const busService = {
  async getAll() {
    // Ensure demo data exists
    await demoService.createDemoData();
    
    const allBuses = await db.select().from(buses);
    const busesWithRoutes = [];

    for (const bus of allBuses) {
      let route = null;
      if (bus.routeId) {
        const [foundRoute] = await db.select().from(routes).where(eq(routes.id, bus.routeId));
        route = foundRoute || null;
      }
      busesWithRoutes.push({ ...bus, route });
    }

    return busesWithRoutes;
  },

  async getById(id: number) {
    const [bus] = await db.select().from(buses).where(eq(buses.id, id));
    if (!bus) throw new Error("Bus not found");

    let route = null;
    if (bus.routeId) {
      const [foundRoute] = await db.select().from(routes).where(eq(routes.id, bus.routeId));
      route = foundRoute || null;
    }

    return { ...bus, route };
  },

  async search(from: string, to: string) {
    const matchingRoutes = await db.select().from(routes).where(
      and(
        like(routes.startLocation, `%${from}%`),
        like(routes.endLocation, `%${to}%`)
      )
    );

    const allRoutes = matchingRoutes.length === 0
      ? await db.select().from(routes).where(
          or(
            like(routes.startLocation, `%${from}%`),
            like(routes.endLocation, `%${to}%`)
          )
        )
      : matchingRoutes;

    const results = [];

    for (const route of allRoutes) {
      const busList = await db.select().from(buses).where(eq(buses.routeId, route.id));
      const stops = await db.select().from(routeStops).where(eq(routeStops.routeId, route.id));

      for (const bus of busList) {
        if (bus.status === "inactive") continue;

        const fromStop = stops.find((s) =>
          s.stopName.toLowerCase().includes(from.toLowerCase())
        );
        const toStop = stops.find((s) =>
          s.stopName.toLowerCase().includes(to.toLowerCase())
        );

        results.push({
          bus: { ...bus, route },
          route,
          fromStop: fromStop || stops[0] || null,
          toStop: toStop || stops[stops.length - 1] || null,
          etaMinutes: route.durationMin || 0,
          availableSeats: bus.capacity,
        });
      }
    }

    return results;
  },

  async getLiveLocation(busId: number) {
    const [location] = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));
    if (!location) throw new Error("No live location found");
    return location;
  },

  async create(data: {
    busNumber: string;
    busName: string;
    capacity: number;
    routeId?: number;
    driverId?: number;
  }) {
    const result = await db.insert(buses).values({
      busNumber: data.busNumber,
      busName: data.busName,
      capacity: data.capacity,
      routeId: data.routeId ?? null,
      driverId: data.driverId ?? null,
      status: "active",
    });

    const insertedId = result[0].insertId;
    const [newBus] = await db.select().from(buses).where(eq(buses.id, insertedId));
    return newBus;
  },

  async update(id: number, data: Record<string, unknown>) {
    await db.update(buses).set(data as Partial<typeof buses.$inferInsert>).where(eq(buses.id, id));
    const [updated] = await db.select().from(buses).where(eq(buses.id, id));
    return updated;
  },

  async remove(id: number) {
    await db.delete(buses).where(eq(buses.id, id));
    return { success: true };
  },
};