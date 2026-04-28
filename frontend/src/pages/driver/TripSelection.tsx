import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/useToast";
import { ArrowRight, MapPin, Play } from "lucide-react";
import { motion } from "framer-motion";

export function TripSelection() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<any>(null);

  const { data: dashboard } = useQuery({
    queryKey: ["driverDashboard"],
    queryFn: async () => {
      const { data } = await api.get("/api/driver/dashboard");
      return data.data;
    },
  });

  const { data: routes } = useQuery({
    queryKey: ["routes"],
    queryFn: async () => {
      const { data } = await api.get("/api/routes");
      return data.data;
    },
  });

  const { data: routeStops } = useQuery({
    queryKey: ["routeStops", selectedRoute?.id],
    queryFn: async () => {
      const { data } = await api.get(`/api/routes/${selectedRoute.id}/stops`);
      return data.data;
    },
    enabled: !!selectedRoute,
  });

  const startTrip = useMutation({
    mutationFn: () => api.post("/api/driver/start-trip", { 
      busId: dashboard?.assignedBus?.id 
    }),
    onSuccess: () => {
      toast({ 
        title: "🚀 Trip Started!", 
        description: "Navigate to Trip Control to manage your trip",
        variant: "success" 
      });
      queryClient.invalidateQueries({ queryKey: ["driverDashboard"] });
      navigate("/driver/trip");
    },
    onError: () => {
      toast({ title: "Failed to start trip", variant: "destructive" });
    },
  });

  const handleSearch = () => {
    if (!fromLocation || !toLocation) {
      toast({ 
        title: "Please enter both locations", 
        variant: "destructive" 
      });
      return;
    }

    const matchingRoute = routes?.find((route: any) => 
      route.startLocation.toLowerCase().includes(fromLocation.toLowerCase()) &&
      route.endLocation.toLowerCase().includes(toLocation.toLowerCase())
    );

    if (matchingRoute) {
      setSelectedRoute(matchingRoute);
    } else {
      toast({ 
        title: "No route found", 
        description: "Try different locations",
        variant: "destructive" 
      });
    }
  };

  const handleStartTrip = () => {
    if (!selectedRoute) {
      toast({ 
        title: "Please select a route first", 
        variant: "destructive" 
      });
      return;
    }
    startTrip.mutate();
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-2">Select Your Trip</h1>
        <p className="text-muted-foreground mb-8">
          Choose your route from start to destination
        </p>

        {!dashboard?.assignedBus ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No bus assigned. Please contact admin.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Bus Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Your Assigned Bus</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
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
                    <p className="font-medium">{dashboard.assignedBus.capacity} seats</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Current Route</p>
                    <p className="font-medium">
                      {dashboard.currentRoute?.routeName || "Not assigned"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trip Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Select Route</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enter your starting point and destination
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="from">From</Label>
                    <Input
                      id="from"
                      placeholder="e.g., Main Gate"
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="to">To</Label>
                    <Input
                      id="to"
                      placeholder="e.g., Library"
                      value={toLocation}
                      onChange={(e) => setToLocation(e.target.value)}
                    />
                  </div>
                </div>
                <Button onClick={handleSearch} className="w-full">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find Route
                </Button>
              </CardContent>
            </Card>

            {/* Selected Route */}
            {selectedRoute && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="border-white/20">
                  <CardHeader>
                    <CardTitle className="text-base">Selected Route</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <p className="font-medium">{selectedRoute.routeName}</p>
                        <p className="text-sm text-muted-foreground">
                          {selectedRoute.startLocation} → {selectedRoute.endLocation}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Distance</p>
                        <p className="font-medium">{selectedRoute.distanceKm} km</p>
                      </div>
                    </div>

                    {/* Checkpoints */}
                    {routeStops && routeStops.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-3">
                          Trip Checkpoints ({routeStops.length} stops)
                        </p>
                        <div className="space-y-2">
                          {routeStops.map((stop: any, idx: number) => (
                            <div 
                              key={stop.id} 
                              className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                            >
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-medium">
                                  {idx + 1}
                                </div>
                                <MapPin className="h-4 w-4 text-white/60" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium">{stop.stopName}</p>
                                <p className="text-xs text-muted-foreground">
                                  ETA: {stop.etaMinutes} min from start
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <Button 
                      onClick={handleStartTrip} 
                      disabled={startTrip.isPending}
                      className="w-full h-12"
                    >
                      {startTrip.isPending ? (
                        <>
                          <div className="h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Starting Trip...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Trip with {routeStops?.length || 0} Checkpoints
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Available Routes */}
            {!selectedRoute && routes && routes.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Available Routes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {routes.map((route: any) => (
                      <button
                        key={route.id}
                        onClick={() => setSelectedRoute(route)}
                        className="w-full text-left p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-sm">{route.routeName}</p>
                            <p className="text-xs text-muted-foreground">
                              {route.startLocation} → {route.endLocation}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-white/40" />
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
