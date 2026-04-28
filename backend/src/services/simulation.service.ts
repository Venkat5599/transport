import { db } from "../db";
import { students, buses, liveLocations, routes, routeStops, bookings } from "../db/schema";
import { eq, and } from "drizzle-orm";

interface StudentWaitingStatus {
  studentId: number;
  studentName: string;
  stopName: string;
  lat: number;
  lng: number;
  bookingId: number;
  waitingSince: Date;
}

// In-memory store for student waiting status
const waitingStudents = new Map<number, StudentWaitingStatus>();

export const simulationService = {
  // Student marks themselves as waiting at a stop
  async markStudentWaiting(studentId: number, bookingId: number, stopName: string) {
    const [student] = await db.select().from(students).where(eq(students.id, studentId));
    if (!student) throw new Error("Student not found");

    const [booking] = await db.select().from(bookings).where(eq(bookings.id, bookingId));
    if (!booking) throw new Error("Booking not found");

    // Get stop coordinates from route stops
    const [bus] = await db.select().from(buses).where(eq(buses.id, booking.busId));
    if (!bus || !bus.routeId) throw new Error("Bus route not found");

    const stops = await db.select().from(routeStops).where(eq(routeStops.routeId, bus.routeId));
    const stop = stops.find(s => s.stopName === stopName);

    if (!stop) throw new Error("Stop not found");

    const waitingStatus: StudentWaitingStatus = {
      studentId,
      studentName: student.name,
      stopName,
      lat: parseFloat(String(stop.lat)),
      lng: parseFloat(String(stop.lng)),
      bookingId,
      waitingSince: new Date(),
    };

    waitingStudents.set(studentId, waitingStatus);

    return {
      success: true,
      message: "Marked as waiting",
      waitingStatus,
    };
  },

  // Student removes waiting status
  async removeStudentWaiting(studentId: number) {
    waitingStudents.delete(studentId);
    return { success: true, message: "Waiting status removed" };
  },

  // Get all students waiting for a specific bus
  async getWaitingStudentsForBus(busId: number) {
    const [bus] = await db.select().from(buses).where(eq(buses.id, busId));
    if (!bus) return [];

    // Get all bookings for this bus today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const busBookings = await db.select().from(bookings).where(
      and(
        eq(bookings.busId, busId),
        eq(bookings.status, "confirmed")
      )
    );

    const bookingIds = busBookings.map(b => b.id);
    const waiting = Array.from(waitingStudents.values()).filter(
      w => bookingIds.includes(w.bookingId)
    );

    return waiting;
  },

  // Get student's waiting status
  async getStudentWaitingStatus(studentId: number) {
    const status = waitingStudents.get(studentId);
    return status || null;
  },

  // Simulate bus movement along route
  async simulateBusMovement(busId: number, routeId: number) {
    const stops = await db.select().from(routeStops)
      .where(eq(routeStops.routeId, routeId))
      .orderBy(routeStops.stopOrder);

    if (stops.length < 2) throw new Error("Route needs at least 2 stops");

    let currentStopIndex = 0;
    const totalStops = stops.length;

    // Start simulation
    const simulationInterval = setInterval(async () => {
      if (currentStopIndex >= totalStops) {
        clearInterval(simulationInterval);
        return;
      }

      const currentStop = stops[currentStopIndex];
      const nextStop = stops[currentStopIndex + 1] || null;

      // Update bus location
      await db.update(liveLocations).set({
        lat: String(currentStop.lat),
        lng: String(currentStop.lng),
        speed: "40",
        currentStop: currentStop.stopName,
        nextStop: nextStop?.stopName || null,
        updatedAt: new Date(),
      }).where(eq(liveLocations.busId, busId));

      currentStopIndex++;
    }, 10000); // Move to next stop every 10 seconds

    return {
      success: true,
      message: "Simulation started",
      totalStops,
    };
  },

  // Calculate distance between two points (Haversine formula)
  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  },

  // Check if bus is near student (within 500m)
  async checkBusNearStudent(busId: number, studentId: number) {
    const [location] = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));
    const waitingStatus = waitingStudents.get(studentId);

    if (!location || !waitingStatus) return { isNear: false, distance: null };

    const distance = this.calculateDistance(
      parseFloat(String(location.lat)),
      parseFloat(String(location.lng)),
      waitingStatus.lat,
      waitingStatus.lng
    );

    const isNear = distance <= 0.5; // Within 500 meters

    return {
      isNear,
      distance: Math.round(distance * 1000), // in meters
      eta: Math.round((distance / 40) * 60), // Assuming 40 km/h speed, ETA in minutes
    };
  },

  // Get all waiting students with their proximity to bus
  async getWaitingStudentsWithProximity(busId: number) {
    const waiting = await this.getWaitingStudentsForBus(busId);
    const [location] = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));

    if (!location) return waiting.map(w => ({ ...w, distance: null, isNear: false }));

    return waiting.map(w => {
      const distance = this.calculateDistance(
        parseFloat(String(location.lat)),
        parseFloat(String(location.lng)),
        w.lat,
        w.lng
      );

      return {
        ...w,
        distance: Math.round(distance * 1000), // in meters
        isNear: distance <= 0.5,
        eta: Math.round((distance / 40) * 60), // ETA in minutes
      };
    });
  },
};
