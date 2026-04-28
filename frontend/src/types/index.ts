export type Role = "student" | "driver" | "admin";
export type BusStatus = "active" | "inactive" | "maintenance" | "on_trip";
export type BookingStatus = "confirmed" | "cancelled" | "completed";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface Student {
  id: number;
  name: string;
  email: string;
  role: "student";
  registrationNumber: string;
  department: string;
  year: number;
  phone: string;
}

export interface Driver {
  id: number;
  name: string;
  email: string;
  role: "driver";
  phone: string;
  licenseNumber: string;
}

export interface Bus {
  id: number;
  busNumber: string;
  busName: string;
  capacity: number;
  routeId: number | null;
  driverId: number | null;
  status: BusStatus;
  route?: Route;
  driver?: Driver;
  currentLocation?: LiveLocation;
  createdAt: string;
}

export interface Route {
  id: number;
  routeName: string;
  startLocation: string;
  endLocation: string;
  distanceKm: number | null;
  durationMin: number | null;
  stops?: RouteStop[];
}

export interface RouteStop {
  id: number;
  routeId: number;
  stopName: string;
  stopOrder: number;
  lat: number | string;
  lng: number | string;
  etaMinutes: number | null;
}

export interface LiveLocation {
  id: number;
  busId: number;
  lat: number | string;
  lng: number | string;
  speed: number | string;
  currentStop: string | null;
  nextStop: string | null;
  updatedAt: string;
}

export interface Booking {
  id: number;
  studentId: number;
  busId: number;
  fromStop: string;
  toStop: string;
  travelDate: string;
  status: BookingStatus;
  bus?: Bus;
  createdAt: string;
}

export interface BusSearchResult {
  bus: Bus;
  route: Route;
  fromStop: RouteStop | null;
  toStop: RouteStop | null;
  etaMinutes: number;
  availableSeats: number;
}

export interface StudentProfile {
  student: Student;
  recentBookings: Booking[];
  favoriteRoutes: Route[];
}

export interface DriverDashboardData {
  driver: Driver;
  assignedBus: Bus | null;
  currentRoute: Route | null;
  tripStatus: "idle" | "on_trip" | "completed";
  passengers: number;
}

export interface AdminStats {
  totalStudents: number;
  totalDrivers: number;
  totalBuses: number;
  activeTrips: number;
  todayBookings: number;
  avgOccupancy: number;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
  read: boolean;
  createdAt: string;
}

export interface FeedbackData {
  id: number;
  studentId: number;
  busId: number;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}