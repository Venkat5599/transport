import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/useToast";
import { MapPin, Clock, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StudentWaitingButtonProps {
  studentId: number;
  bookingId: number;
  stopName: string;
  busId: number;
}

export function StudentWaitingButton({ 
  studentId, 
  bookingId, 
  stopName,
  busId 
}: StudentWaitingButtonProps) {
  const { toast } = useToast();
  const [isWaiting, setIsWaiting] = useState(false);

  // Check current waiting status
  const { data: waitingStatus, refetch } = useQuery({
    queryKey: ["waitingStatus", studentId],
    queryFn: async () => {
      const { data } = await api.get(`/api/simulation/student/waiting/${studentId}`);
      return data.data;
    },
    refetchInterval: 5000, // Check every 5 seconds
  });

  // Check bus proximity
  const { data: proximity } = useQuery({
    queryKey: ["busProximity", busId, studentId],
    queryFn: async () => {
      const { data } = await api.get(`/api/simulation/proximity/${busId}/${studentId}`);
      return data.data;
    },
    enabled: isWaiting,
    refetchInterval: 3000, // Check every 3 seconds when waiting
  });

  useEffect(() => {
    setIsWaiting(!!waitingStatus);
  }, [waitingStatus]);

  // Show notification when bus is near
  useEffect(() => {
    if (proximity?.isNear && isWaiting) {
      toast({
        title: "🚌 Bus Approaching!",
        description: `Your bus is ${proximity.distance}m away. Get ready!`,
        variant: "success",
      });
    }
  }, [proximity?.isNear]);

  const markWaiting = useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/api/simulation/student/waiting", {
        studentId,
        bookingId,
        stopName,
      });
      return data;
    },
    onSuccess: () => {
      setIsWaiting(true);
      refetch();
      toast({
        title: "✅ Marked as Waiting",
        description: "Driver will be notified of your presence",
        variant: "success",
      });
    },
    onError: () => {
      toast({
        title: "Failed to mark waiting",
        variant: "destructive",
      });
    },
  });

  const removeWaiting = useMutation({
    mutationFn: async () => {
      const { data } = await api.delete(`/api/simulation/student/waiting/${studentId}`);
      return data;
    },
    onSuccess: () => {
      setIsWaiting(false);
      refetch();
      toast({
        title: "Waiting status removed",
        variant: "default",
      });
    },
  });

  return (
    <div className="space-y-4">
      {!isWaiting ? (
        <Button
          onClick={() => markWaiting.mutate()}
          disabled={markWaiting.isPending}
          className="w-full h-12"
        >
          <MapPin className="h-4 w-4 mr-2" />
          I'm Waiting at {stopName}
        </Button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <MapPin className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-white rounded-full animate-ping" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Waiting at {stopName}</p>
                    <p className="text-xs text-muted-foreground">
                      Driver has been notified
                    </p>
                  </div>
                </div>
                <Badge variant="success" className="flex items-center gap-1">
                  <span className="h-2 w-2 bg-white rounded-full animate-pulse" />
                  Active
                </Badge>
              </div>

              <AnimatePresence>
                {proximity && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 pt-2 border-t border-white/10"
                  >
                    {proximity.isNear ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 animate-pulse" />
                        <span className="text-sm font-semibold">
                          Bus is {proximity.distance}m away! 🎉
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>ETA: ~{proximity.eta} min</span>
                        </div>
                        <span className="text-muted-foreground">
                          {proximity.distance}m away
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <Button
                variant="outline"
                size="sm"
                onClick={() => removeWaiting.mutate()}
                disabled={removeWaiting.isPending}
                className="w-full"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Cancel Waiting
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
