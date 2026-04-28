import { db } from "../db";
import { students, drivers, admins } from "../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, comparePassword } from "../utils/hash";
import { generateTokens } from "../utils/jwt";

const DEV_AUTH_BYPASS_ENABLED =
  process.env.NODE_ENV !== "production" &&
  (process.env.ENABLE_DEV_AUTH_BYPASS || "true") === "true";
const DEV_ADMIN_EMAIL = process.env.TEST_ADMIN_EMAIL || "admin@srm.edu.in";
const DEV_ADMIN_PASSWORD = process.env.TEST_ADMIN_PASSWORD || "admin123";
const DEV_STUDENT_EMAIL = "student@srm.edu.in";
const DEV_STUDENT_PASSWORD = "student123";
const DEV_DRIVER_EMAIL = "driver@srm.edu.in";
const DEV_DRIVER_PASSWORD = "driver123";

export const authService = {
  async registerStudent(data: {
    name: string;
    email: string;
    password: string;
    registrationNumber: string;
    phone: string;
    department?: string;
    year?: number;
  }) {
    const existing = await db.select().from(students).where(eq(students.email, data.email));
    if (existing.length > 0) {
      throw new Error("Email already registered");
    }

    const existingReg = await db.select().from(students).where(eq(students.registrationNumber, data.registrationNumber));
    if (existingReg.length > 0) {
      throw new Error("Registration number already registered");
    }

    const passwordHash = await hashPassword(data.password);
    const result = await db.insert(students).values({
      name: data.name,
      email: data.email,
      passwordHash,
      registrationNumber: data.registrationNumber,
      phone: data.phone,
      department: data.department ?? null,
      year: data.year ?? null,
    });

    const [newStudent] = await db.select().from(students).where(eq(students.id, result[0].insertId));
    const tokens = generateTokens({ id: newStudent.id, email: newStudent.email, role: "student" });

    return {
      user: {
        id: newStudent.id,
        name: newStudent.name,
        email: newStudent.email,
        role: "student",
        registrationNumber: newStudent.registrationNumber,
        department: newStudent.department,
        year: newStudent.year,
        phone: newStudent.phone,
      },
      ...tokens,
    };
  },

  async registerDriver(data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    licenseNumber: string;
  }) {
    const existing = await db.select().from(drivers).where(eq(drivers.email, data.email));
    if (existing.length > 0) {
      throw new Error("Email already registered");
    }

    const passwordHash = await hashPassword(data.password);
    const result = await db.insert(drivers).values({
      name: data.name,
      email: data.email,
      passwordHash,
      phone: data.phone,
      licenseNumber: data.licenseNumber,
    });

    const [newDriver] = await db.select().from(drivers).where(eq(drivers.id, result[0].insertId));
    const tokens = generateTokens({ id: newDriver.id, email: newDriver.email, role: "driver" });

    return {
      user: {
        id: newDriver.id,
        name: newDriver.name,
        email: newDriver.email,
        role: "driver",
        phone: newDriver.phone,
        licenseNumber: newDriver.licenseNumber,
      },
      ...tokens,
    };
  },

  async login(email: string, password: string, role: string) {
    // Dev bypass for admin
    if (
      DEV_AUTH_BYPASS_ENABLED &&
      role === "admin" &&
      email === DEV_ADMIN_EMAIL &&
      password === DEV_ADMIN_PASSWORD
    ) {
      const tokens = generateTokens({ id: 0, email, role: "admin" });
      return {
        user: {
          id: 0,
          name: "Test Admin",
          email,
          role: "admin",
        },
        ...tokens,
      };
    }

    // Dev bypass for student
    if (
      DEV_AUTH_BYPASS_ENABLED &&
      role === "student" &&
      email === DEV_STUDENT_EMAIL &&
      password === DEV_STUDENT_PASSWORD
    ) {
      const tokens = generateTokens({ id: 999, email, role: "student" });
      return {
        user: {
          id: 999,
          name: "Test Student",
          email,
          role: "student",
          registrationNumber: "RA2111003010999",
          department: "Computer Science",
          year: 3,
          phone: "9876543210",
        },
        ...tokens,
      };
    }

    // Dev bypass for driver
    if (
      DEV_AUTH_BYPASS_ENABLED &&
      role === "driver" &&
      email === DEV_DRIVER_EMAIL &&
      password === DEV_DRIVER_PASSWORD
    ) {
      const tokens = generateTokens({ id: 888, email, role: "driver" });
      return {
        user: {
          id: 888,
          name: "Test Driver",
          email,
          role: "driver",
          phone: "9876543211",
          licenseNumber: "DL1234567890",
        },
        ...tokens,
      };
    }

    let user: any;

    if (role === "student") {
      const [found] = await db.select().from(students).where(eq(students.email, email));
      user = found;
    } else if (role === "driver") {
      const [found] = await db.select().from(drivers).where(eq(drivers.email, email));
      user = found;
    } else if (role === "admin") {
      const [found] = await db.select().from(admins).where(eq(admins.email, email));
      user = found;
    }

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      throw new Error("Invalid credentials");
    }

    const tokens = generateTokens({ id: user.id, email: user.email, role });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
        phone: user.phone ?? undefined,
        ...(role === "student" ? { registrationNumber: user.registrationNumber, department: user.department, year: user.year } : {}),
        ...(role === "driver" ? { licenseNumber: user.licenseNumber } : {}),
      },
      ...tokens,
    };
  },

  async getMe(userId: number, role: string) {
    let user: any;

    if (role === "student") {
      const [found] = await db.select().from(students).where(eq(students.id, userId));
      user = found;
    } else if (role === "driver") {
      const [found] = await db.select().from(drivers).where(eq(drivers.id, userId));
      user = found;
    } else if (role === "admin") {
      const [found] = await db.select().from(admins).where(eq(admins.id, userId));
      user = found;
    }

    if (!user) {
      throw new Error("User not found");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role,
      phone: user.phone ?? undefined,
    };
  },
};