import { db } from "./index";
import * as schema from "./schema";
import { hashPassword } from "../utils/hash";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Create admin user
    console.log("Creating admin user...");
    const adminPassword = await hashPassword("admin123");
    await db.insert(schema.admins).values({
      id: 0,
      name: "Admin User",
      email: "admin@srm.edu.in",
      passwordHash: adminPassword,
      role: "admin",
    }).onDuplicateKeyUpdate({ set: { name: "Admin User" } });

    // Create test student
    console.log("Creating test student...");
    const studentPassword = await hashPassword("student123");
    await db.insert(schema.students).values({
      id: 999,
      name: "Test Student",
      registrationNumber: "RA2111003010999",
      email: "student@srm.edu.in",
      passwordHash: studentPassword,
      department: "Computer Science",
      year: 3,
      phone: "9876543210",
    }).onDuplicateKeyUpdate({ set: { name: "Test Student" } });

    // Create test driver
    console.log("Creating test driver...");
    const driverPassword = await hashPassword("driver123");
    await db.insert(schema.drivers).values({
      id: 888,
      name: "Test Driver",
      phone: "9876543211",
      licenseNumber: "DL-TEST-888",
      email: "driver@srm.edu.in",
      passwordHash: driverPassword,
      isActive: true,
    }).onDuplicateKeyUpdate({ set: { name: "Test Driver" } });

    // Create demo route
    console.log("Creating demo route...");
    const [route] = await db.insert(schema.routes).values({
      routeName: "Demo Campus Route",
      startLocation: "Main Gate",
      endLocation: "Library",
      distanceKm: "5.5",
      durationMin: 20,
    }).onDuplicateKeyUpdate({ set: { routeName: "Demo Campus Route" } });

    const routeId = route.insertId;

    // Create route stops
    console.log("Creating route stops...");
    const stops = [
      { name: "Main Gate", lat: "12.8230", lng: "80.0440", order: 1, eta: 0 },
      { name: "Academic Block 1", lat: "12.8235", lng: "80.0445", order: 2, eta: 5 },
      { name: "Hostel Block A", lat: "12.8240", lng: "80.0450", order: 3, eta: 10 },
      { name: "Food Court", lat: "12.8245", lng: "80.0455", order: 4, eta: 15 },
      { name: "Library", lat: "12.8250", lng: "80.0460", order: 5, eta: 20 },
    ];

    for (const stop of stops) {
      await db.insert(schema.routeStops).values({
        routeId: Number(routeId),
        stopName: stop.name,
        stopOrder: stop.order,
        lat: stop.lat,
        lng: stop.lng,
        etaMinutes: stop.eta,
      }).onDuplicateKeyUpdate({ set: { stopName: stop.name } });
    }

    // Create demo bus
    console.log("Creating demo bus...");
    const [bus] = await db.insert(schema.buses).values({
      busNumber: "DEMO-001",
      busName: "Campus Express",
      capacity: 40,
      routeId: Number(routeId),
      driverId: 888,
      status: "active",
    }).onDuplicateKeyUpdate({ set: { busName: "Campus Express" } });

    const busId = bus.insertId;

    // Create initial location for the bus
    console.log("Creating initial bus location...");
    await db.insert(schema.liveLocations).values({
      busId: Number(busId),
      lat: "12.8230",
      lng: "80.0440",
      speed: "0",
      currentStop: "Main Gate",
      nextStop: "Academic Block 1",
    }).onDuplicateKeyUpdate({ set: { currentStop: "Main Gate" } });

    // Create additional routes
    console.log("Creating additional routes...");
    const additionalRoutes = [
      {
        routeName: "Hostel to Academic Block",
        startLocation: "Hostel Block A",
        endLocation: "Academic Block 1",
        distanceKm: "2.0",
        durationMin: 8,
      },
      {
        routeName: "City Route - Kattankulathur",
        startLocation: "SRM Main Gate",
        endLocation: "Kattankulathur Station",
        distanceKm: "3.5",
        durationMin: 15,
      },
      {
        routeName: "Tech Park Shuttle",
        startLocation: "SRM University",
        endLocation: "Tech Park",
        distanceKm: "8.0",
        durationMin: 25,
      },
    ];

    for (const route of additionalRoutes) {
      await db.insert(schema.routes).values(route);
    }

    // Create additional buses
    console.log("Creating additional buses...");
    const additionalBuses = [
      {
        busNumber: "SRM-101",
        busName: "Morning Express",
        capacity: 45,
        routeId: Number(routeId),
        status: "active",
      },
      {
        busNumber: "SRM-102",
        busName: "Evening Shuttle",
        capacity: 40,
        routeId: Number(routeId),
        status: "active",
      },
      {
        busNumber: "SRM-103",
        busName: "Night Rider",
        capacity: 35,
        routeId: Number(routeId),
        status: "inactive",
      },
    ];

    for (const bus of additionalBuses) {
      await db.insert(schema.buses).values(bus);
    }

    console.log("✅ Database seeded successfully!");
    console.log("\n📝 Test Credentials:");
    console.log("Admin: admin@srm.edu.in / admin123");
    console.log("Student: student@srm.edu.in / student123");
    console.log("Driver: driver@srm.edu.in / driver123");
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("🎉 Seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  });
