import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

interface RouteStop {
  id: number;
  stopName: string;
  lat: number | string;
  lng: number | string;
  stopOrder: number;
  etaMinutes: number;
}

export function useBusSimulation(busId: number, stops: RouteStop[], enabled: boolean = true) {
  const queryClient = useQueryClient();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const currentStopIndexRef = useRef(0);

  useEffect(() => {
    if (!enabled || !stops || stops.length < 2) {
      return;
    }

    // Start simulation
    const simulateBusMovement = async () => {
      const totalStops = stops.length;
      
      if (currentStopIndexRef.current >= totalStops) {
        // Reset to beginning
        currentStopIndexRef.current = 0;
      }

      const currentStop = stops[currentStopIndexRef.current];
      const nextStop = stops[currentStopIndexRef.current + 1] || null;

      try {
        // Convert coordinates to numbers
        const lat = typeof currentStop.lat === 'string' ? parseFloat(currentStop.lat) : currentStop.lat;
        const lng = typeof currentStop.lng === 'string' ? parseFloat(currentStop.lng) : currentStop.lng;

        // Update bus location
        await api.post("/api/driver/update-location", {
          busId,
          lat,
          lng,
          speed: 40,
          currentStop: currentStop.stopName,
          nextStop: nextStop?.stopName || null,
        });

        // Invalidate queries to trigger refetch
        queryClient.invalidateQueries({ queryKey: ["busLiveLocation", busId] });
        
        // Move to next stop
        currentStopIndexRef.current++;
      } catch (error) {
        console.error("Failed to update bus location:", error);
      }
    };

    // Initial update
    simulateBusMovement();

    // Update every 8 seconds
    intervalRef.current = setInterval(simulateBusMovement, 8000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [busId, stops, enabled, queryClient]);

  return {
    isSimulating: enabled && stops && stops.length >= 2,
  };
}
