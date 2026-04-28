import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useGeolocation } from "@/hooks/useLocation";
import { BusMap } from "@/components/map/BusMap";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/useToast";
import { MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export function TripControl() {
  const { toast } = useToast();
  const { startWatch, watching } = useGeolocation();

  const [tripActive, setTripActive] = useState(true); // Start active by default
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [mapForceUpdate, setMapForceUpdate] = useState(0);

  // Get all routes to find the latest one
  const { data: routesData } = useQuery({
    queryKey: ["allRoutes"],
    queryFn: async () => {
      const { data } = await api.get("/api/routes");
      return data;
    },
  });

  // Get the latest route (most recently created)
  const latestRoute = routesData?.data?.[routesData.data.length - 1];

  // Get route stops for the latest route
  const { data: routeStops } = useQuery({
    queryKey: ["routeStops", latestRoute?.id],
    queryFn: async () => {
      if (!latestRoute?.id) return [];
      const { data } = await api.get(`/api/routes/${latestRoute.id}/stops`);
      return data.data || [];
    },
    enabled: !!latestRoute?.id,
  });

  // Mock bus location based on current stop
  const currentStop = routeStops?.[currentStopIndex];
  const busLocation = currentStop ? {
    id: 1, // Mock ID
    busId: 1, // Mock bus ID
    lat: parseFloat(currentStop.lat),
    lng: parseFloat(currentStop.lng),
    speed: "25",
    currentStop: currentStop.stopName,
    nextStop: routeStops?.[currentStopIndex + 1]?.stopName || null,
    updatedAt: new Date().toISOString(),
  } : null;
  
  // Debug logging
  console.log('Driver View Debug:', {
    currentStopIndex,
    totalStops: routeStops?.length,
    currentStop: currentStop?.stopName,
    nextStop: routeStops?.[currentStopIndex + 1]?.stopName,
    routeStops: routeStops?.map((s: any) => s.stopName)
  });

  console.log('TripControl - Current bus location:', busLocation);

  // Mark checkpoint as reached
  const markCheckpoint = useMutation({
    mutationFn: async (stopIndex: number) => {
      const stop = routeStops[stopIndex];
      const nextStop = routeStops[stopIndex + 1];
      if (!stop) throw new Error("Stop not found");
      
      // Update location to this checkpoint
      await api.post("/api/driver/mark-checkpoint", {
        busId: 1, // Mock bus ID
        checkpointName: stop.stopName,
        lat: parseFloat(stop.lat),
        lng: parseFloat(stop.lng),
        nextStopName: nextStop?.stopName || null, // Include next stop
      });
      
      return { stopIndex, stop, nextStop };
    },
    onSuccess: (data) => {
      // Update the current stop index IMMEDIATELY for UI feedback
      const newIndex = data.stopIndex + 1;
      setCurrentStopIndex(newIndex);
      
      // Force map update
      setMapForceUpdate(prev => prev + 1);
      
      // Show immediate feedback with enhanced styling
      toast({ 
        title: `🎯 Checkpoint Reached!`, 
        description: `✅ ${data.stop.stopName} - Watch the bus move on the map!`,
        variant: "success" 
      });
      
      // Show bus movement notification with animation details
      setTimeout(() => {
        toast({
          title: "🚌 Bus Moving with Trail",
          description: `Animated movement in progress - students see live updates`,
          variant: "default"
        });
      }, 1000);
      
      // Show arrival notification
      setTimeout(() => {
        toast({
          title: "📍 Arrival Animation",
          description: `Bus will show special arrival effect when reaching destination`,
          variant: "default"
        });
      }, 3500);
      
      if (newIndex >= routeStops.length) {
        setTimeout(() => {
          toast({
            title: "🏁 Trip Completed!",
            description: "All destinations reached - great job!",
            variant: "success"
          });
        }, 2000);
        setTripActive(false);
      }
    },
    onError: () => {
      toast({ title: "Failed to mark checkpoint", variant: "destructive" });
    },
  });

  // Auto-start GPS tracking
  useEffect(() => {
    if (routeStops?.length > 0) {
      startWatch();
    }
  }, [routeStops]);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Live Trip Control</h1>
            <p className="text-muted-foreground mt-1">
              Mark destinations as you reach them - students see real-time updates
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success" className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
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
                <h3 className="text-lg font-semibold mb-2">No Active Route</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Create a route to start live tracking and checkpoint marking.
                </p>
                <Button onClick={() => window.location.href = '/driver/create-trip'} className="mb-4">
                  Create New Route
                </Button>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 max-w-md mx-auto">
                  <p className="text-sm text-blue-400 font-medium mb-2">💡 How it works</p>
                  <p className="text-xs text-muted-foreground">
                    1. Create a route from point A to B<br/>
                    2. Get live map with checkpoints<br/>
                    3. Mark destinations when reached<br/>
                    4. Students see real-time updates
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {/* Live Map & Checkpoint Control */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Live Route Map & Checkpoint Control
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Route: {latestRoute.routeName} • {routeStops.length} destinations
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Live Map */}
                  <div>
                    <div className="h-80 bg-white/5 rounded-lg overflow-hidden mb-4">
                      <BusMap
                        stops={routeStops}
                        busLocation={busLocation}
                        animated
                        className="h-full"
                        forceUpdate={mapForceUpdate}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span>Live Tracking Active</span>
                        {markCheckpoint.isPending && (
                          <div className="flex items-center gap-1 text-orange-400">
                            <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                            <span className="text-xs">Bus animating with trail...</span>
                          </div>
                        )}
                      </div>
                      <div className="text-muted-foreground">
                        GPS: {watching ? "Active" : "Inactive"}
                      </div>
                    </div>
                    
                    {/* Enhanced Animation Info */}
                    <div className="mt-3 p-3 bg-gradient-to-r from-blue-500/10 to-green-500/10 border border-blue-500/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-blue-400">Enhanced Bus Animation</span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                          <span>Moving icon with trail effects during travel</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                          <span>Special arrival animation at each destination</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                          <span>4-second smooth movement with visual feedback</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Debug Info */}
                    {busLocation && (
                      <div className="mt-2 p-2 bg-blue-500/10 rounded text-xs">
                        <div className="font-medium text-blue-400 mb-1">🐛 Debug Info:</div>
                        <div>Current Stop Index: {currentStopIndex}</div>
                        <div>Bus Location: {busLocation.lat.toFixed(4)}, {busLocation.lng.toFixed(4)}</div>
                        <div>Current Stop: {busLocation.currentStop}</div>
                        <div>Next Stop: {busLocation.nextStop || "None"}</div>
                        <div>Updated: {new Date(busLocation.updatedAt).toLocaleTimeString()}</div>
                      </div>
                    )}
                  </div>

                  {/* Checkpoint Controls */}
                  <div>
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <Navigation className="h-4 w-4" />
                      Mark Destinations
                    </h4>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                      {routeStops.map((stop: any, idx: number) => {
                        const isCompleted = idx < currentStopIndex;
                        const isCurrent = idx === currentStopIndex;
                        const isPending = idx > currentStopIndex;

                        return (
                          <div 
                            key={stop.id} 
                            className={`flex items-center gap-3 p-4 rounded-lg transition-all ${
                              isCurrent ? 'bg-blue-500/20 border border-blue-500/40' : 
                              isCompleted ? 'bg-green-500/20 border border-green-500/40' : 
                              'bg-white/5 border border-white/10'
                            }`}
                          >
                            <div
                              className={`rounded-full h-8 w-8 flex items-center justify-center text-sm font-bold ${
                                isCompleted
                                  ? "bg-green-500 text-white"
                                  : isCurrent
                                  ? "bg-blue-500 text-white animate-pulse"
                                  : "bg-white/20 text-white/60"
                              }`}
                            >
                              {isCompleted ? "✓" : idx + 1}
                            </div>
                            
                            <div className="flex-1">
                              <p className={`font-medium ${
                                isCompleted ? "text-green-400" : 
                                isCurrent ? "text-blue-400" : 
                                "text-white/60"
                              }`}>
                                {stop.stopName}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                📍 {parseFloat(stop.lat).toFixed(4)}, {parseFloat(stop.lng).toFixed(4)}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {isCompleted ? "✅ Completed" : 
                                 isCurrent ? "🚌 Current destination" : 
                                 "⏳ Upcoming"}
                              </p>
                            </div>

                            {isCurrent && (
                              <Button
                                size="sm"
                                onClick={() => markCheckpoint.mutate(idx)}
                                disabled={markCheckpoint.isPending}
                                className="bg-green-600 hover:bg-green-700 text-white font-medium px-4"
                              >
                                {markCheckpoint.isPending ? (
                                  <>
                                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                    Marking & Animating...
                                  </>
                                ) : (
                                  <>
                                    <MapPin className="h-4 w-4 mr-2" />
                                    Mark Reached
                                  </>
                                )}
                              </Button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Progress Summary */}
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Trip Progress</span>
                        <span className="font-medium">
                          {currentStopIndex} / {routeStops.length} destinations
                        </span>
                      </div>
                      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                          style={{ width: `${(currentStopIndex / routeStops.length) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        🎯 Students see live updates when you mark checkpoints
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trip Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Trip Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Route</p>
                    <p className="font-medium">{latestRoute.routeName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Current Location</p>
                    <p className="font-medium">{currentStop?.stopName || "Starting point"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Next Destination</p>
                    <p className="font-medium">{routeStops[currentStopIndex + 1]?.stopName || "Final stop"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <p className="font-medium flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      {tripActive ? "Active" : "Completed"}
                    </p>
                  </div>
                </div>
                
                  <div className="flex gap-3 mt-4">
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = '/driver/create-trip'}
                  >
                    New Route
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      // Force re-render by updating timestamp
                      setMapForceUpdate(prev => prev + 1);
                      toast({ title: "🔄 Map refreshed", variant: "default" });
                    }}
                  >
                    Refresh Map
                  </Button>
                  {currentStopIndex >= routeStops.length && (
                    <Button
                      onClick={() => {
                        setCurrentStopIndex(0);
                        setTripActive(true);
                        toast({ title: "Trip restarted", variant: "success" });
                      }}
                    >
                      Restart Trip
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </motion.div>
    </div>
  );
}