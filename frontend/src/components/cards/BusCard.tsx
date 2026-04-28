import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Bus } from "@/types";
import { MapPin, Users, Clock, Navigation } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface BusCardProps {
  bus: Bus;
  showTrack?: boolean;
}

const statusColors: Record<string, "default" | "success" | "warning" | "destructive"> = {
  active: "success",
  on_trip: "success",
  inactive: "destructive",
  maintenance: "warning",
};

export function BusCard({ bus, showTrack = true }: BusCardProps) {
  const navigate = useNavigate();

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{bus.busName}</CardTitle>
          <Badge variant={statusColors[bus.status] || "default"}>
            {bus.status.replace("_", " ")}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{bus.busNumber}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {bus.route && (
            <>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>{bus.route.startLocation}</span>
                <span className="text-muted-foreground">→</span>
                <span>{bus.route.endLocation}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{bus.route.durationMin} min</span>
                <span>•</span>
                <span>{bus.route.distanceKm} km</span>
              </div>
            </>
          )}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>Capacity: {bus.capacity}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => navigate(`/student/bus/${bus.id}`)}
          >
            View Details
          </Button>
          {showTrack && bus.status !== "inactive" && (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => navigate(`/student/track/${bus.id}`)}
            >
              <Navigation className="h-4 w-4 mr-1" />
              Track Live
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}