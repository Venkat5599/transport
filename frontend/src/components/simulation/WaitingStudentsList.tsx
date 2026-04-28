import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, MapPin, Clock, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

interface WaitingStudentsListProps {
  busId: number;
}

interface WaitingStudent {
  studentId: number;
  studentName: string;
  stopName: string;
  distance: number | null;
  isNear: boolean;
  eta: number;
  waitingSince: string;
}

export function WaitingStudentsList({ busId }: WaitingStudentsListProps) {
  const { data: waitingStudents, isLoading } = useQuery<WaitingStudent[]>({
    queryKey: ["waitingStudents", busId],
    queryFn: async () => {
      const { data } = await api.get(`/api/simulation/driver/waiting-students/${busId}`);
      return data.data || [];
    },
    refetchInterval: 3000, // Refresh every 3 seconds
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-4 w-4" />
            Waiting Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </CardContent>
      </Card>
    );
  }

  const nearbyStudents = waitingStudents?.filter(s => s.isNear) || [];
  const upcomingStudents = waitingStudents?.filter(s => !s.isNear) || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-4 w-4" />
            Waiting Students
          </CardTitle>
          {waitingStudents && waitingStudents.length > 0 && (
            <Badge variant="secondary">
              {waitingStudents.length} waiting
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {!waitingStudents || waitingStudents.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No students waiting</p>
          </div>
        ) : (
          <>
            {/* Nearby Students - Priority */}
            {nearbyStudents.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <AlertCircle className="h-4 w-4 animate-pulse" />
                  Nearby ({nearbyStudents.length})
                </div>
                {nearbyStudents.map((student, idx) => (
                  <motion.div
                    key={student.studentId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/10 border border-white/20"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-white/10 border border-white/20">
                        {student.studentName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {student.studentName}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{student.stopName}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="success" className="text-xs">
                        {student.distance}m
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Upcoming Students */}
            {upcomingStudents.length > 0 && (
              <div className="space-y-2">
                {nearbyStudents.length > 0 && (
                  <div className="flex items-center gap-2 text-sm font-semibold pt-2 border-t border-white/10">
                    <Clock className="h-4 w-4" />
                    Upcoming ({upcomingStudents.length})
                  </div>
                )}
                {upcomingStudents.map((student, idx) => (
                  <motion.div
                    key={student.studentId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-white/10 border border-white/20">
                        {student.studentName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {student.studentName}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{student.stopName}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        ~{student.eta} min
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(student.distance! / 1000).toFixed(1)} km
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
