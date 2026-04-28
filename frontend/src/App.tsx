import { Routes, Route, useLocation } from "react-router-dom";
import { LenisProvider } from "./lib/lenis";
import { ThemeProvider } from "./lib/theme";
import { Toaster } from "./components/ui/toaster";
import { Navbar } from "./components/navbar/Navbar";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { LandingPage } from "./pages/home/LandingPage";
import { AboutPage } from "./pages/home/AboutPage";
import { ContactPage } from "./pages/home/ContactPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { StudentDashboard } from "./pages/student/StudentDashboard";
import { SearchBuses } from "./pages/student/SearchBuses";
import { BusDetail } from "./pages/student/BusDetail";
import { LiveTracking } from "./pages/student/LiveTracking";
import { MyBookings } from "./pages/student/MyBookings";
import { DriverDashboard } from "./pages/driver/DriverDashboard";
import { TripControl } from "./pages/driver/TripControl";
import { TripSelection } from "./pages/driver/TripSelection";
import { CreateTrip } from "./pages/driver/CreateTrip";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { ManageBuses } from "./pages/admin/ManageBuses";
import { ManageRoutes } from "./pages/admin/ManageRoutes";
import { ManageDrivers } from "./pages/admin/ManageDrivers";
import { Analytics } from "./pages/admin/Analytics";

function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const hideNavbar = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register";
  const isLandingShell = location.pathname === "/";

  return (
    <LenisProvider>
      <ThemeProvider>
        <div className="relative min-h-screen bg-black text-white">
          {!isLandingShell && (
            <div className="pointer-events-none absolute inset-0 z-0">
              <div className="absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-white/[0.04] blur-[120px]" />
              <div className="absolute -left-16 bottom-0 h-[280px] w-[280px] rounded-full bg-white/[0.03] blur-[90px]" />
            </div>
          )}
          {!hideNavbar && <Navbar />}
          <main className="relative z-10">{children}</main>
          <Toaster />
        </div>
      </ThemeProvider>
    </LenisProvider>
  );
}

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/search"
          element={
            <ProtectedRoute role="student">
              <SearchBuses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/bus/:id"
          element={
            <ProtectedRoute role="student">
              <BusDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/track/:busId"
          element={
            <ProtectedRoute role="student">
              <LiveTracking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/bookings"
          element={
            <ProtectedRoute role="student">
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/driver"
          element={
            <ProtectedRoute role="driver">
              <DriverDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/driver/create-trip"
          element={
            <ProtectedRoute role="driver">
              <CreateTrip />
            </ProtectedRoute>
          }
        />
        <Route
          path="/driver/trip-select"
          element={
            <ProtectedRoute role="driver">
              <TripSelection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/driver/trip"
          element={
            <ProtectedRoute role="driver">
              <TripControl />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/buses"
          element={
            <ProtectedRoute role="admin">
              <ManageBuses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/routes"
          element={
            <ProtectedRoute role="admin">
              <ManageRoutes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/drivers"
          element={
            <ProtectedRoute role="admin">
              <ManageDrivers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute role="admin">
              <Analytics />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AppLayout>
  );
}

export default App;