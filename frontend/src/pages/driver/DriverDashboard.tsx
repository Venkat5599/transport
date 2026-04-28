import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/cards/StatCard";
import { Bus, MapPin, Users, Navigation, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export function DriverDashboard() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const { data: dashboard, isLoading } = useQuery({
    queryKey: ["driverDashboard"],
    queryFn: async () => {
      const { data } = await api.get("/api/driver/dashboard");
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-muted rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Driver Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome, {user?.name}
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/driver/create-trip")} variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create Trip
            </Button>
            <Button onClick={() => navigate("/driver/trip")}>
              <Navigation className="h-4 w-4 mr-2" />
              {dashboard?.tripStatus === "on_trip" ? "Manage Trip" : "Trip Control"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Status"
            value={dashboard?.tripStatus === "on_trip" ? "On Trip" : "Idle"}
            icon={Bus}
          />
          <StatCard
            title="Passengers"
            value={dashboard?.passengers || 0}
            icon={Users}
          />
          <StatCard
            title="Assigned Bus"
            value={dashboard?.assignedBus?.busNumber || "None"}
            icon={MapPin}
          />
        </div>

        {dashboard?.assignedBus && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Assigned Bus</CardTitle>
                <Badge variant={dashboard.tripStatus === "on_trip" ? "success" : "secondary"}>
                  {dashboard.tripStatus === "on_trip" ? "On Trip" : "Available"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Bus Name</p>
                  <p className="font-medium">{dashboard.assignedBus.busName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Bus Number</p>
                  <p className="font-medium">{dashboard.assignedBus.busNumber}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Capacity</p>
                  <p className="font-medium">{dashboard.assignedBus.capacity}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Route</p>
                  <p className="font-medium">
                    {dashboard.currentRoute?.routeName || "Not assigned"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}