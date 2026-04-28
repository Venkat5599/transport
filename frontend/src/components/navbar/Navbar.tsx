import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/auth.store";
import { useTheme } from "@/lib/theme";
import { getInitials } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bus, Moon, Sun, Menu, X, LogOut, LocateFixed, Ticket } from "lucide-react";
import { useState } from "react";
import type { Role } from "@/types";

export function Navbar() {
  const { user, isAuthenticated } = useAuthStore();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const logout = useAuthStore((s) => s.logout);

  const protectedPaths: Record<Exclude<Role, 'admin'>, Array<{label: string, path: string}>> = {
    student: [
      { label: "Dashboard", path: "/student" },
      { label: "Search Buses", path: "/student/search" },
      { label: "My Bookings", path: "/student/bookings" },
    ],
    driver: [
      { label: "Dashboard", path: "/driver" },
      { label: "Trip Control", path: "/driver/trip" },
    ],
  };

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Search", path: "/student/search" },
    { label: "Routes", path: "/about" },
    { label: "Help", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between px-4 mx-auto max-w-7xl">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm">
            <Bus className="h-5 w-5" />
          </div>
          <span>SRM Drives</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-white ${
                location.pathname === link.path
                  ? "text-white"
                  : "text-white/60"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {isAuthenticated && user && (
            <>
              {user.role !== 'admin' && protectedPaths[user.role]?.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </>
          )}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="outline" onClick={() => navigate("/student/search")}>
            <LocateFixed className="mr-2 h-4 w-4" /> Track bus
          </Button>

          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-white/10 border border-white/20 text-xs">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{user.name}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button onClick={() => navigate("/register")}>Register</Button>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/40 backdrop-blur-xl p-4">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="rounded-md p-2 text-sm font-medium hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && user && (
              <>
                {user.role !== 'admin' && protectedPaths[user.role]?.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-sm font-medium p-2 rounded-md hover:bg-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </>
            )}
            <div className="flex items-center gap-2 pt-2 border-t">
              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              {isAuthenticated ? (
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => {
                    logout();
                    navigate("/login");
                    setMobileOpen(false);
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </Button>
              ) : (
                <>
                  <Button variant="ghost" className="flex-1" onClick={() => navigate("/login")}>
                    Login
                  </Button>
                  <Button className="flex-1" onClick={() => navigate("/register")}>
                    Register
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}