import { motion } from "framer-motion";
import { useAuthStore } from "@/store/auth.store";
import { useBuses } from "@/hooks/useBuses";
import { Card, CardContent } from "@/components/ui/card";
import { BusCard } from "@/components/cards/BusCard";
import { StartDemoButton } from "@/components/demo/StartDemoButton";
import { useNavigate } from "react-router-dom";
import { Bus, Calendar, Navigation, Star } from "lucide-react";

export function StudentDashboard() {
  const user = useAuthStore((s) => s.user);
  const { data: buses, isLoading: busesLoading } = useBuses();
  const navigate = useNavigate();

  const quickActions = [
    { label: "Search Buses", icon: Bus, path: "/student/search", color: "text-blue-500" },
    { label: "Live Tracking", icon: Navigation, path: "/student/track/1", color: "text-green-500" },
    { label: "My Bookings", icon: Calendar, path: "/student/bookings", color: "text-purple-500" },
    { label: "Saved Routes", icon: Star, path: "/student/bookings", color: "text-yellow-500" },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name?.split(" ")[0]}! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Track your buses, plan your commute, and ride smarter.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action, i) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(action.path)}
            >
              <CardContent className="p-4 flex flex-col items-center gap-2">
                <action.icon className={`h-8 w-8 ${action.color}`} />
                <span className="text-sm font-medium">{action.label}</span>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Demo Trip Button */}
      <div className="mb-8">
        <StartDemoButton />
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Available Buses</h2>
        {busesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                  <div className="h-3 bg-muted rounded w-1/2 mb-2" />
                  <div className="h-3 bg-muted rounded w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : buses && buses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {buses.slice(0, 6).map((bus) => (
              <BusCard key={bus.id} bus={bus} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <Bus className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No buses available right now.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}