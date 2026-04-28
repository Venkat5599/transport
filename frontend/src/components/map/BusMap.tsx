import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LiveLocation, RouteStop } from "@/types";
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from "@/lib/constants";

interface BusMapProps {
  stops?: RouteStop[];
  busLocation?: LiveLocation | null;
  center?: [number, number];
  zoom?: number;
  className?: string;
  animated?: boolean;
  forceUpdate?: number; // Add this to force re-renders
}

// Enhanced bus icon with pulsing animation and movement indicator
const busIcon = L.divIcon({
  html: `<div class="bus-marker" style="
    background: linear-gradient(45deg, #22c55e, #16a34a);
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
    box-shadow: 0 6px 20px rgba(34,197,94,0.8);
    border: 4px solid white;
    animation: buspulse 2s infinite;
    position: relative;
    z-index: 1000;
  ">🚌</div>
  <div class="bus-trail" style="
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 70px;
    height: 70px;
    border: 2px solid rgba(34,197,94,0.3);
    border-radius: 50%;
    animation: busTrail 2s infinite;
    z-index: 999;
  "></div>
  <style>
    @keyframes buspulse {
      0% { 
        transform: scale(1); 
        box-shadow: 0 6px 20px rgba(34,197,94,0.8);
        background: linear-gradient(45deg, #22c55e, #16a34a);
      }
      50% { 
        transform: scale(1.15); 
        box-shadow: 0 8px 25px rgba(34,197,94,1);
        background: linear-gradient(45deg, #16a34a, #15803d);
      }
      100% { 
        transform: scale(1); 
        box-shadow: 0 6px 20px rgba(34,197,94,0.8);
        background: linear-gradient(45deg, #22c55e, #16a34a);
      }
    }
    @keyframes busTrail {
      0% { 
        transform: translate(-50%, -50%) scale(0.8);
        opacity: 0.8;
      }
      50% { 
        transform: translate(-50%, -50%) scale(1.2);
        opacity: 0.4;
      }
      100% { 
        transform: translate(-50%, -50%) scale(1.5);
        opacity: 0;
      }
    }
  </style>`,
  className: "",
  iconSize: [50, 50],
  iconAnchor: [25, 25],
});

// Moving bus icon (used during animation)
const movingBusIcon = L.divIcon({
  html: `<div class="moving-bus-marker" style="
    background: linear-gradient(45deg, #f59e0b, #d97706);
    width: 55px;
    height: 55px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 26px;
    box-shadow: 0 8px 25px rgba(245,158,11,0.9);
    border: 4px solid white;
    animation: movingPulse 0.8s infinite;
    position: relative;
    z-index: 1001;
  ">🚌</div>
  <div class="moving-trail" style="
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 80px;
    height: 80px;
    border: 3px solid rgba(245,158,11,0.4);
    border-radius: 50%;
    animation: movingTrail 0.8s infinite;
    z-index: 1000;
  "></div>
  <style>
    @keyframes movingPulse {
      0% { 
        transform: scale(1); 
        box-shadow: 0 8px 25px rgba(245,158,11,0.9);
      }
      50% { 
        transform: scale(1.2); 
        box-shadow: 0 10px 30px rgba(245,158,11,1);
      }
      100% { 
        transform: scale(1); 
        box-shadow: 0 8px 25px rgba(245,158,11,0.9);
      }
    }
    @keyframes movingTrail {
      0% { 
        transform: translate(-50%, -50%) scale(0.6);
        opacity: 0.9;
      }
      100% { 
        transform: translate(-50%, -50%) scale(1.8);
        opacity: 0;
      }
    }
  </style>`,
  className: "",
  iconSize: [55, 55],
  iconAnchor: [27.5, 27.5],
});

// Starting point icon (green)
const startIcon = L.divIcon({
  html: `<div style="
    background: linear-gradient(45deg, #22c55e, #16a34a);
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 3px 8px rgba(34,197,94,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 12px;
    font-weight: bold;
  ">A</div>`,
  className: "",
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// Final destination icon (red)
const endIcon = L.divIcon({
  html: `<div style="
    background: linear-gradient(45deg, #ef4444, #dc2626);
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 4px 10px rgba(239,68,68,0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 14px;
    font-weight: bold;
    animation: destinationPulse 3s infinite;
  ">🏁</div>
  <style>
    @keyframes destinationPulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.15); }
      100% { transform: scale(1); }
    }
  </style>`,
  className: "",
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// Intermediate stop icon (blue)
const stopIcon = L.divIcon({
  html: `<div style="
    background: linear-gradient(45deg, #3b82f6, #2563eb);
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: 0 2px 6px rgba(59,130,246,0.4);
  "></div>`,
  className: "",
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export function BusMap({
  stops = [],
  busLocation,
  center = DEFAULT_MAP_CENTER,
  zoom = DEFAULT_MAP_ZOOM,
  className = "",
  animated = true,
  forceUpdate = 0,
}: BusMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const remainingRouteRef = useRef<L.Polyline | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const [previousBusLocation, setPreviousBusLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      dragging: true,
      touchZoom: true,
    }).setView(center, zoom);
    
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach(marker => map.removeLayer(marker));
    markersRef.current = [];

    if (stops.length > 0) {
      // Filter out stops with invalid coordinates
      const validStops = stops.filter(stop => {
        const lat = typeof stop.lat === 'string' ? parseFloat(stop.lat) : stop.lat;
        const lng = typeof stop.lng === 'string' ? parseFloat(stop.lng) : stop.lng;
        return !isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0;
      });

      if (validStops.length === 0) {
        console.warn('No valid stop coordinates found');
        return;
      }

      // Add markers for each stop
      validStops.forEach((stop, index) => {
        const lat = typeof stop.lat === 'string' ? parseFloat(stop.lat) : stop.lat;
        const lng = typeof stop.lng === 'string' ? parseFloat(stop.lng) : stop.lng;
        
        let icon = stopIcon;
        let popupContent = `<b>${stop.stopName}</b><br>ETA: ${stop.etaMinutes} min`;
        
        if (index === 0) {
          // Starting point
          icon = startIcon;
          popupContent = `<b>🚀 Starting Point</b><br><b>${stop.stopName}</b><br>Journey begins here`;
        } else if (index === validStops.length - 1) {
          // Final destination
          icon = endIcon;
          popupContent = `<b>🏁 Final Destination</b><br><b>${stop.stopName}</b><br>Journey ends here`;
        }
        
        const marker = L.marker([lat, lng], { icon })
          .addTo(map)
          .bindPopup(popupContent);
          
        markersRef.current.push(marker);
      });

      // Create route coordinates
      const routeCoords: [number, number][] = validStops.map((s) => {
        const lat = typeof s.lat === 'string' ? parseFloat(s.lat) : s.lat;
        const lng = typeof s.lng === 'string' ? parseFloat(s.lng) : s.lng;
        return [lat, lng];
      });

      // Main route line (full route)
      if (routeLineRef.current) {
        map.removeLayer(routeLineRef.current);
      }
      
      routeLineRef.current = L.polyline(routeCoords, {
        color: "#3b82f6",
        weight: 6,
        opacity: 0.8,
        dashArray: animated ? "15, 10" : undefined,
        lineCap: "round",
        lineJoin: "round",
      }).addTo(map);

      // Add route direction arrows
      if (routeCoords.length > 1) {
        for (let i = 0; i < routeCoords.length - 1; i++) {
          const start = routeCoords[i];
          const end = routeCoords[i + 1];
          const midpoint: [number, number] = [
            (start[0] + end[0]) / 2,
            (start[1] + end[1]) / 2
          ];
          
          // Calculate arrow rotation
          const angle = Math.atan2(end[1] - start[1], end[0] - start[0]) * 180 / Math.PI;
          
          const arrowIcon = L.divIcon({
            html: `<div style="
              color: #3b82f6;
              font-size: 16px;
              transform: rotate(${angle + 90}deg);
              text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
            ">▶</div>`,
            className: "",
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          });
          
          const arrowMarker = L.marker(midpoint, { icon: arrowIcon }).addTo(map);
          markersRef.current.push(arrowMarker);
        }
      }

      // Fit map to show entire route
      map.fitBounds(L.latLngBounds(routeCoords), { padding: [30, 30] });
    }
  }, [stops, animated]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !busLocation || !stops.length) return;

    // Convert lat/lng to numbers and validate
    const lat = typeof busLocation.lat === 'string' ? parseFloat(busLocation.lat) : busLocation.lat;
    const lng = typeof busLocation.lng === 'string' ? parseFloat(busLocation.lng) : busLocation.lng;

    // Check if coordinates are valid
    if (isNaN(lat) || isNaN(lng) || lat === 0 || lng === 0) {
      console.warn('Invalid bus location coordinates:', { lat, lng });
      return;
    }

    const busPos: [number, number] = [lat, lng];
    console.log('Updating bus position to:', busPos, 'Current stop:', busLocation.currentStop);

    // Smooth animation function for bus movement
    const animateBusToPosition = (targetPos: [number, number]) => {
      if (!busMarkerRef.current) return;

      const currentPos = busMarkerRef.current.getLatLng();
      const startPos: [number, number] = [currentPos.lat, currentPos.lng];
      
      console.log('Animating bus from:', startPos, 'to:', targetPos);
      
      // Calculate distance
      const distance = Math.sqrt(
        Math.pow(targetPos[0] - startPos[0], 2) + 
        Math.pow(targetPos[1] - startPos[1], 2)
      );
      
      console.log('Animation distance:', distance);
      
      if (distance < 0.0001) {
        // Very small movement, just update position
        busMarkerRef.current.setLatLng(targetPos);
        console.log('Small movement, direct update');
        return;
      }

      // Change to moving icon during animation
      busMarkerRef.current.setIcon(movingBusIcon);
      console.log('Changed to moving bus icon');

      // Animate movement over 4 seconds for better visibility
      const duration = 4000;
      const startTime = Date.now();
      
      // Add movement trail effect
      const trailMarkers: L.Marker[] = [];
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth movement
        const easeInOutCubic = (t: number) => 
          t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        
        const easedProgress = easeInOutCubic(progress);
        
        const currentLat = startPos[0] + (targetPos[0] - startPos[0]) * easedProgress;
        const currentLng = startPos[1] + (targetPos[1] - startPos[1]) * easedProgress;
        
        busMarkerRef.current?.setLatLng([currentLat, currentLng]);
        
        // Add trail markers every 15% of progress
        if (progress > 0 && Math.floor(progress * 100) % 15 === 0 && trailMarkers.length < 7) {
          const trailIcon = L.divIcon({
            html: `<div style="
              width: 12px;
              height: 12px;
              background: rgba(245,158,11,0.7);
              border-radius: 50%;
              border: 2px solid rgba(255,255,255,0.8);
              animation: fadeOut 3s forwards;
              box-shadow: 0 2px 8px rgba(245,158,11,0.4);
            "></div>
            <style>
              @keyframes fadeOut {
                0% { opacity: 0.9; transform: scale(1.2); }
                50% { opacity: 0.6; transform: scale(1); }
                100% { opacity: 0; transform: scale(0.3); }
              }
            </style>`,
            className: "",
            iconSize: [12, 12],
            iconAnchor: [6, 6],
          });
          
          const trailMarker = L.marker([currentLat, currentLng], { icon: trailIcon }).addTo(map);
          trailMarkers.push(trailMarker);
          
          // Remove trail marker after 3 seconds
          setTimeout(() => {
            try {
              map.removeLayer(trailMarker);
            } catch (e) {
              // Marker already removed
            }
          }, 3000);
        }
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          console.log('Animation completed - showing arrival effect');
          
          // Animation complete - show arrival effect
          const arrivalIcon = L.divIcon({
            html: `<div style="
              background: linear-gradient(45deg, #22c55e, #16a34a);
              width: 65px;
              height: 65px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-size: 30px;
              box-shadow: 0 10px 35px rgba(34,197,94,1);
              border: 5px solid white;
              animation: arrivalPulse 1.5s ease-out;
              position: relative;
              z-index: 1002;
            ">🚌</div>
            <div style="
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 100px;
              height: 100px;
              border: 3px solid rgba(34,197,94,0.6);
              border-radius: 50%;
              animation: arrivalRipple 1.5s ease-out;
              z-index: 1001;
            "></div>
            <style>
              @keyframes arrivalPulse {
                0% { transform: scale(1.8); opacity: 0.6; }
                30% { transform: scale(2.2); opacity: 1; }
                70% { transform: scale(1.1); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
              }
              @keyframes arrivalRipple {
                0% { 
                  transform: translate(-50%, -50%) scale(0.3);
                  opacity: 0.9;
                }
                50% { 
                  transform: translate(-50%, -50%) scale(1.5);
                  opacity: 0.5;
                }
                100% { 
                  transform: translate(-50%, -50%) scale(2.5);
                  opacity: 0;
                }
              }
            </style>`,
            className: "",
            iconSize: [65, 65],
            iconAnchor: [32.5, 32.5],
          });
          
          busMarkerRef.current?.setIcon(arrivalIcon);
          
          // Clean up any remaining trail markers
          trailMarkers.forEach(marker => {
            try {
              map.removeLayer(marker);
            } catch (e) {
              // Marker already removed
            }
          });
          
          // Return to normal icon after arrival effect
          setTimeout(() => {
            busMarkerRef.current?.setIcon(busIcon);
            console.log('Returned to normal bus icon');
          }, 1500);
        }
      };
      
      animate();
    };

    // Update or create bus marker
    if (busMarkerRef.current) {
      console.log('Updating existing bus marker');
      if (animated && previousBusLocation) {
        // Check if position actually changed
        const prevLat = previousBusLocation[0];
        const prevLng = previousBusLocation[1];
        const positionChanged = Math.abs(lat - prevLat) > 0.0001 || Math.abs(lng - prevLng) > 0.0001;
        
        if (positionChanged) {
          console.log('Position changed, animating...');
          animateBusToPosition(busPos);
        } else {
          console.log('Position unchanged, no animation needed');
        }
      } else {
        // Direct update without animation
        console.log('Direct update without animation');
        busMarkerRef.current.setLatLng(busPos);
      }
    } else {
      // Create new bus marker
      console.log('Creating new bus marker at:', busPos);
      busMarkerRef.current = L.marker(busPos, { icon: busIcon })
        .addTo(map)
        .bindPopup(
          `<b>🚌 Live Bus Location</b><br>
           Speed: ${busLocation.speed} km/h<br>
           ${busLocation.currentStop ? `At: ${busLocation.currentStop}` : "En route"}<br>
           ${busLocation.nextStop ? `Next: ${busLocation.nextStop}` : "Final destination"}`
        );
    }

    // Update popup content
    busMarkerRef.current.setPopupContent(
      `<b>🚌 Live Bus Location</b><br>
       Speed: ${busLocation.speed} km/h<br>
       ${busLocation.currentStop ? `At: ${busLocation.currentStop}` : "En route"}<br>
       ${busLocation.nextStop ? `Next: ${busLocation.nextStop}` : "Final destination"}<br>
       <small>Updated: ${new Date(busLocation.updatedAt).toLocaleTimeString()}</small>`
    );

    // Store current position for next animation
    setPreviousBusLocation(busPos);

    // Show remaining route from current bus location to final destination
    if (remainingRouteRef.current) {
      map.removeLayer(remainingRouteRef.current);
    }

    const validStops = stops.filter(stop => {
      const stopLat = typeof stop.lat === 'string' ? parseFloat(stop.lat) : stop.lat;
      const stopLng = typeof stop.lng === 'string' ? parseFloat(stop.lng) : stop.lng;
      return !isNaN(stopLat) && !isNaN(stopLng);
    });

    if (validStops.length > 0) {
      const finalDestination = validStops[validStops.length - 1];
      const finalLat = typeof finalDestination.lat === 'string' ? parseFloat(finalDestination.lat) : finalDestination.lat;
      const finalLng = typeof finalDestination.lng === 'string' ? parseFloat(finalDestination.lng) : finalDestination.lng;
      
      // Draw animated line from current bus location to final destination
      remainingRouteRef.current = L.polyline([busPos, [finalLat, finalLng]], {
        color: "#ef4444",
        weight: 4,
        opacity: 0.7,
        dashArray: animated ? "10, 5" : undefined,
        lineCap: "round",
      }).addTo(map);
    }

    // Don't auto-fit bounds every time - let user control the map
    // Only fit bounds on initial load
    if (!previousBusLocation) {
      const bounds = L.latLngBounds([busPos]);
      if (validStops.length > 0) {
        validStops.forEach(stop => {
          const stopLat = typeof stop.lat === 'string' ? parseFloat(stop.lat) : stop.lat;
          const stopLng = typeof stop.lng === 'string' ? parseFloat(stop.lng) : stop.lng;
          bounds.extend([stopLat, stopLng]);
        });
      }
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [busLocation, stops, animated, previousBusLocation, forceUpdate]);

  return (
    <div
      ref={mapRef}
      className={`w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden ${className}`}
    />
  );
}