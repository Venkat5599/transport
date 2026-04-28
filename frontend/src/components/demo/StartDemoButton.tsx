import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/useToast";
import { Play, Rocket, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function StartDemoButton() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [demoBusId, setDemoBusId] = useState<number | null>(null);

  const startDemo = useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/api/demo/start-demo-trip");
      return data;
    },
    onSuccess: (data) => {
      setDemoBusId(data.data.busId);
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      toast({
        title: "🚀 Demo Trip Started!",
        description: "Bus is now moving. Click 'Track Live' to see it in action!",
        variant: "success",
      });
    },
    onError: () => {
      toast({
        title: "Failed to start demo",
        variant: "destructive",
      });
    },
  });

  const handleTrackLive = () => {
    if (demoBusId) {
      navigate(`/student/track/${demoBusId}`);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Rocket className="h-5 w-5" />
          Quick Demo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Start a demo bus trip to see live tracking in action!
        </p>

        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            <span>Route: Main Gate → Library (5 stops)</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            <span>Duration: ~20 minutes</span>
          </div>
        </div>

        {!demoBusId ? (
          <Button
            onClick={() => startDemo.mutate()}
            disabled={startDemo.isPending}
            className="w-full"
          >
            {startDemo.isPending ? (
              <>
                <div className="h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Starting...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start Demo Trip
              </>
            )}
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-2"
          >
            <div className="bg-white/5 border border-white/20 rounded-lg p-3 text-center">
              <p className="text-sm font-semibold mb-1">
                ✅ Demo Trip Active!
              </p>
              <p className="text-xs text-muted-foreground">
                Bus is moving through stops
              </p>
            </div>
            <Button
              onClick={handleTrackLive}
              variant="outline"
              className="w-full"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Track Live
            </Button>
          </motion.div>
        )}

        <div className="text-xs text-muted-foreground space-y-1 pt-2 border-t border-white/10">
          <p>• Bus moves every 8 seconds</p>
          <p>• Mark yourself as waiting to test alerts</p>
          <p>• Get notified when bus is nearby</p>
        </div>
      </CardContent>
    </Card>
  );
}
