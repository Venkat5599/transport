import { Hono } from "hono";
import { simulationService } from "../services/simulation.service";

const app = new Hono();

// Student marks as waiting at stop
app.post("/student/waiting", async (c) => {
  try {
    const { studentId, bookingId, stopName } = await c.req.json();
    const result = await simulationService.markStudentWaiting(studentId, bookingId, stopName);
    return c.json({ success: true, data: result });
  } catch (error: any) {
    return c.json({ success: false, message: error.message }, 400);
  }
});

// Student removes waiting status
app.delete("/student/waiting/:studentId", async (c) => {
  try {
    const studentId = parseInt(c.req.param("studentId"));
    const result = await simulationService.removeStudentWaiting(studentId);
    return c.json({ success: true, data: result });
  } catch (error: any) {
    return c.json({ success: false, message: error.message }, 400);
  }
});

// Get student's waiting status
app.get("/student/waiting/:studentId", async (c) => {
  try {
    const studentId = parseInt(c.req.param("studentId"));
    const status = await simulationService.getStudentWaitingStatus(studentId);
    return c.json({ success: true, data: status });
  } catch (error: any) {
    return c.json({ success: false, message: error.message }, 400);
  }
});

// Driver gets waiting students for their bus
app.get("/driver/waiting-students/:busId", async (c) => {
  try {
    const busId = parseInt(c.req.param("busId"));
    const students = await simulationService.getWaitingStudentsWithProximity(busId);
    return c.json({ success: true, data: students });
  } catch (error: any) {
    return c.json({ success: false, message: error.message }, 400);
  }
});

// Check if bus is near student
app.get("/proximity/:busId/:studentId", async (c) => {
  try {
    const busId = parseInt(c.req.param("busId"));
    const studentId = parseInt(c.req.param("studentId"));
    const proximity = await simulationService.checkBusNearStudent(busId, studentId);
    return c.json({ success: true, data: proximity });
  } catch (error: any) {
    return c.json({ success: false, message: error.message }, 400);
  }
});

// Start bus simulation (for testing)
app.post("/simulate-bus/:busId", async (c) => {
  try {
    const busId = parseInt(c.req.param("busId"));
    const { routeId } = await c.req.json();
    const result = await simulationService.simulateBusMovement(busId, routeId);
    return c.json({ success: true, data: result });
  } catch (error: any) {
    return c.json({ success: false, message: error.message }, 400);
  }
});

export default app;
