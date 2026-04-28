import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/useToast";
import { Play, Square } from "lucide-react";

export function BusSimulator() {
  const { toast } = useToast();
  const [busId, setBusId] = useState("");
  const [routeId, setRouteId] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);

  const startSimulation = useMutation({
    mutationFn: async () => {
      const { data } = await api.post(`/api/simulation/simulate-bus/${busId}`, {
        routeId: parseInt(routeId),
      });
      return data;
    },
    onSuccess: (data) => {
      setIsSimulating(true);
      toast({
        title: "🚌 Simulation Started",
        description: `Bus will move through ${data.data.totalStops} stops`,
        variant: "success",
      });
    },
    onError: () => {
      toast({
        title: "Failed to start simulation",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">🎮 Bus Movement Simulator</CardTitle>
        <p className="text-xs text-muted-foreground">
          Test the live tracking feature by simulating bus movement
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="busId">Bus ID</Label>
          <Input
            id="busId"
            type="number"
            placeholder="Enter bus ID"
            value={busId}
            onChange={(e) => setBusId(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="routeId">Route ID</Label>
          <Input
            id="routeId"
            type="number"
            placeholder="Enter route ID"
            value={routeId}
            onChange={(e) => setRouteId(e.target.value)}
          />
        </div>

        <Button
          className="w-full"
          onClick={() => startSimulation.mutate()}
          disabled={!busId || !routeId || startSimulation.isPending || isSimulating}
        >
          {isSimulating ? (
            <>
              <Square className="h-4 w-4 mr-2" />
              Simulating...
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Start Simulation
            </>
          )}
        </Button>

        <div className="text-xs text-muted-foreground space-y-1 pt-2 border-t">
          <p>• Bus will move through route stops automatically</p>
          <p>• Each stop takes ~10 seconds</p>
          <p>• Students will see real-time updates</p>
          <p>• Drivers will see proximity alerts</p>
        </div>
      </CardContent>
    </Card>
  );
}
