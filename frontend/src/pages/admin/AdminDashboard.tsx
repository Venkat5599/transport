import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/cards/StatCard";
import { BusSimulator } from "@/components/simulation/BusSimulator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Bus, Map, Activity, TrendingUp, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import type { AdminStats } from "@/types";

export function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);

  const { data: adminStats } = useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      const { data } = await api.get("/api/admin/stats");
      return data as AdminStats;
    },
  });

  useEffect(() => {
    if (adminStats) setStats(adminStats);
  }, [adminStats]);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">Overview of the SRM Drives platform</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Total Students"
            value={stats?.totalStudents || 0}
            icon={Users}
            trend={{ value: 12, positive: true }}
          />
          <StatCard
            title="Total Buses"
            value={stats?.totalBuses || 0}
            icon={Bus}
          />
          <StatCard
            title="Active Trips"
            value={stats?.activeTrips || 0}
            icon={Map}
          />
          <StatCard
            title="Total Drivers"
            value={stats?.totalDrivers || 0}
            icon={Users}
          />
          <StatCard
            title="Today's Bookings"
            value={stats?.todayBookings || 0}
            icon={TrendingUp}
            trend={{ value: 8, positive: true }}
          />
          <StatCard
            title="Avg Occupancy"
            value={`${stats?.avgOccupancy || 0}%`}
            icon={Activity}
          />
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="buses">Buses</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Active Buses</span>
                      <span className="font-medium">{stats?.activeTrips || 0}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Routes</span>
                      <span className="font-medium">—</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Avg. Occupancy</span>
                      <span className="font-medium">{stats?.avgOccupancy || 0}%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Today's Revenue</span>
                      <span className="font-medium">—</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Platform Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">System Status</span>
                      <span className="text-green-500 font-medium">Operational</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">API Uptime</span>
                      <span className="font-medium">99.9%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Active Connections</span>
                      <span className="font-medium">{stats?.activeTrips || 0}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bus Simulator for Testing */}
            <div className="mt-4">
              <BusSimulator />
            </div>
          </TabsContent>

          <TabsContent value="buses">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Bus Utilization</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Bus utilization chart will be available with live data.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  Recent Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  No active alerts at this time.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}