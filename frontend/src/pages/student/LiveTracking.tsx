import { useParams, useNavigate } from "react-router-dom";
import { useBus, useBusLiveLocation } from "@/hooks/useBuses";
import { useRouteStops } from "@/hooks/useRoutes";
import { useAuthStore } from "@/store/auth.store";
import { useBusSimulation } from "@/hooks/useBusSimulation";
import { BusMap } from "@/components/map/BusMap";
import { StudentWaitingButton } from "@/components/simulation/StudentWaitingButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Radio, Play, MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export function LiveTracking() {
  const { busId } = useParams<{ busId: string }>();
  const navigate = useNavigate();
  const id = parseInt(busId || "0");
  const user = useAuthStore((s) => s.user);

  // Get the latest route for live tracking (same as driver sees)
  const { data: routesData } = useQuery({
    queryKey: ["studentRoutes"],
    queryFn: async () => {
      const { data } = await api.get("/api/routes");
      return data;
    },
    refetchInterval: 3000, // Refresh every 3 seconds for live updates
  });

  // Get the latest route (most recently created by driver)
  const latestRoute = routesData?.data?.[routesData.data.length - 1];

  // Get route stops for the latest route
  const { data: routeStops } = useQuery({
    queryKey: ["studentRouteStops", latestRoute?.id],
    queryFn: async () => {
      if (!latestRoute?.id) return [];
      const { data } = await api.get(`/api/routes/${latestRoute.id}/stops`);
      return data.data || [];
    },
    enabled: !!latestRoute?.id,
    refetchInterval: 3000, // Live updates
  });

  // Get live bus location updates
  const { data: liveLocation } = useQuery({
    queryKey: ["studentLiveLocation"],
    queryFn: async () => {
      const { data } = await api.get("/api/buses/1/live"); // Mock bus ID
      return data.data;
    },
    refetchInterval: 3000, // Live updates
    enabled: !!routeStops?.length,
  });

  // Calculate current progress based on live location
  const currentStopIndex = routeStops?.findIndex(
    (stop: any) => stop.stopName === liveLocation?.currentStop
  ) ?? -1; // Use -1 if not found
  
  // Calculate completed destinations (progress)
  // If bus is at stop index 0 (first stop), 0 destinations completed
  // If bus is at stop index 1 (second stop), 1 destination completed
  const completedDestinations = Math.max(0, currentStopIndex);
  
  // Debug logging
  console.log('Student View Debug:', {
    currentStop: liveLocation?.currentStop,
    currentStopIndex,
    completedDestinations,
    totalStops: routeStops?.length,
    routeStops: routeStops?.map((s: any) => s.stopName),
    liveLocation
  });

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Live Tracking</h1>
              <p className="text-sm text-muted-foreground">
                {latestRoute?.routeName || "Real-time bus tracking"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success" className="flex items-center gap-1">
              <span className="live-dot h-2 w-2 bg-green-300 rounded-full animate-pulse" />
              LIVE
            </Badge>
          </div>
        </div>

        {!latestRoute || !routeStops?.length ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <div className="mx-auto w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mb-4">
                  <Navigation className="w-8 h-8 text-yellow-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No Active Routes</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  No drivers are currently running routes. Check back later for live tracking.
                </p>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 max-w-md mx-auto">
                  <p className="text-sm text-blue-400 font-medium mb-2">📍 Live Tracking</p>
                  <p className="text-xs text-muted-foreground">
                    When drivers start routes, you'll see real-time bus locations and checkpoint progress here.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Live Map - Main View */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Live Route Map
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Real-time bus location and route progress
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="h-96 bg-white/5 rounded-lg overflow-hidden">
                    <BusMap
                      stops={routeStops || []}
                      busLocation={liveLocation || null}
                      animated
                      className="h-full"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Live Tracking Active</span>
                    </div>
                    <div className="text-muted-foreground">
                      Updated: {liveLocation ? new Date(liveLocation.updatedAt).toLocaleTimeString() : 'Waiting...'}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Status & Progress */}
            <div className="space-y-4">
              {/* Real-time Status */}
              {liveLocation && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Radio className="h-4 w-4 animate-pulse" />
                      Real-time Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm">
                      <p className="text-muted-foreground">Current Location</p>
                      <p className="font-medium">{liveLocation.currentStop || "En route"}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Heading To</p>
                      <p className="font-medium">{liveLocation.nextStop || "Final destination"}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Speed</p>
                      <p className="font-medium">{liveLocation.speed} km/h</p>
                    </div>
                    <div className="text-xs text-muted-foreground pt-2 border-t border-white/10">
                      Last updated: {new Date(liveLocation.updatedAt).toLocaleTimeString()}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Trip Progress - Read-only for Students */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Trip Progress</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Live checkpoint updates from driver
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {routeStops?.map((stop: any, idx: number) => {
                      const isCompleted = idx < currentStopIndex;
                      const isCurrent = liveLocation?.currentStop === stop.stopName;
                      const isNext = liveLocation?.nextStop === stop.stopName;

                      return (
                        <div 
                          key={stop.id} 
                          className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                            isCurrent ? 'bg-blue-500/20 border border-blue-500/40' : 
                            isCompleted ? 'bg-green-500/20 border border-green-500/40' : 
                            'bg-white/5'
                          }`}
                        >
                          <div className="flex flex-col items-center">
                            <div
                              className={`rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold ${
                                isCompleted
                                  ? "bg-green-500 text-white"
                                  : isCurrent
                                  ? "bg-blue-500 text-white animate-pulse"
                                  : "bg-white/20 text-white/60"
                              }`}
                            >
                              {isCompleted ? "✓" : idx + 1}
                            </div>
                            {idx < routeStops.length - 1 && (
                              <div className={`w-0.5 h-6 ${isCompleted ? "bg-green-500" : "bg-white/20"}`} />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className={`text-sm font-medium ${
                                isCompleted ? "text-green-400" : 
                                isCurrent ? "text-blue-400" : 
                                "text-white/60"
                              }`}>
                                {stop.stopName}
                              </p>
                              {isCurrent && (
                                <Badge variant="secondary" className="text-xs">
                                  🚌 Bus Here
                                </Badge>
                              )}
                              {isNext && (
                                <Badge variant="secondary" className="text-xs">
                                  Next
                                </Badge>
                              )}
                              {isCompleted && (
                                <Badge variant="success" className="text-xs">
                                  ✓ Completed
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {isCompleted ? "✅ Driver marked as reached" : 
                               isCurrent ? "🚌 Bus currently here" : 
                               `ETA: ${stop.etaMinutes} min`}
                            </p>
                          </div>
                        </div>
                      );
                    }) || (
                      <div className="text-center py-4 text-muted-foreground">
                        <MapPin className="h-6 w-6 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No route data available</p>
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  {routeStops && routeStops.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Journey Progress</span>
                        <span className="font-medium">
                          {completedDestinations} / {routeStops.length} destinations
                        </span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                          style={{ width: `${Math.max(0, (completedDestinations / routeStops.length) * 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        🔄 Updates automatically when driver marks checkpoints
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Student Actions */}
              {user && routeStops && routeStops.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Student Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <StudentWaitingButton
                      studentId={user.id}
                      bookingId={1}
                      stopName={routeStops[0]?.stopName || "Starting point"}
                      busId={1}
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Mark yourself as waiting to get proximity alerts
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}