# Checkpoint System - Technical Documentation

## Overview
The checkpoint system allows drivers to mark their progress through route stops, providing real-time location updates to students tracking the bus.

---

## How It Works

### 1. Trip Initialization
When a driver starts a trip:
```
1. Driver clicks "Start Trip"
2. System sets bus status to "on_trip"
3. Bus location initialized at first checkpoint
4. Current stop = First stop
5. Next stop = Second stop
```

### 2. Checkpoint Marking
When driver reaches a stop:
```
1. Driver clicks "Mark Checkpoint Reached"
2. System finds current stop in route
3. Updates bus location to next stop coordinates
4. Current stop = Next stop
5. Next stop = Stop after that
6. Progress bar updates
7. Students see updated location
```

### 3. Student View
Students see:
```
- ✓ Completed checkpoints (white)
- 🚌 Current checkpoint (highlighted)
- Next checkpoint (labeled)
- Pending checkpoints (grayed)
- Progress percentage
```

---

## Database Flow

### Tables Involved

#### 1. `routes`
```sql
id | route_name | start_location | end_location | distance_km | duration_min
1  | Demo Route | Main Gate      | Library      | 5.50        | 20
```

#### 2. `route_stops`
```sql
id | route_id | stop_name        | stop_order | lat       | lng       | eta_minutes
1  | 1        | Main Gate        | 1          | 12.823000 | 80.044000 | 0
2  | 1        | Academic Block 1 | 2          | 12.823500 | 80.044500 | 5
3  | 1        | Hostel Block A   | 3          | 12.824000 | 80.045000 | 10
4  | 1        | Food Court       | 4          | 12.824500 | 80.045500 | 15
5  | 1        | Library          | 5          | 12.825000 | 80.046000 | 20
```

#### 3. `buses`
```sql
id | bus_number | bus_name        | capacity | route_id | driver_id | status
1  | DEMO-001   | Campus Express  | 40       | 1        | 888       | on_trip
```

#### 4. `live_locations`
```sql
id | bus_id | lat       | lng       | speed | current_stop     | next_stop        | updated_at
1  | 1      | 12.823500 | 80.044500 | 0.0   | Academic Block 1 | Hostel Block A   | 2026-04-28 ...
```

---

## API Endpoints

### Start Trip
```http
POST /api/driver/start-trip
Content-Type: application/json
Authorization: Bearer <token>

{
  "busId": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Trip started",
  "data": {
    "success": true,
    "message": "Trip started"
  }
}
```

**What Happens:**
1. Bus status → "on_trip"
2. Live location created at first stop
3. Current stop = First stop name
4. Next stop = Second stop name

---

### Mark Checkpoint
```http
POST /api/driver/mark-next-stop
Content-Type: application/json
Authorization: Bearer <token>

{
  "busId": 1
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "currentStop": "Hostel Block A",
    "nextStop": "Food Court",
    "isLastStop": false
  }
}
```

**What Happens:**
1. Find current stop in route_stops
2. Get next stop (stop_order + 1)
3. Update live_locations:
   - lat/lng → next stop coordinates
   - current_stop → next stop name
   - next_stop → stop after that
4. Return updated info

---

### Get Live Location
```http
GET /api/buses/:busId/live
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "busId": 1,
    "lat": "12.8240000",
    "lng": "80.0450000",
    "speed": "0.0",
    "currentStop": "Hostel Block A",
    "nextStop": "Food Court",
    "updatedAt": "2026-04-28T18:30:00.000Z"
  }
}
```

---

### End Trip
```http
POST /api/driver/end-trip
Content-Type: application/json
Authorization: Bearer <token>

{
  "busId": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Trip ended"
}
```

**What Happens:**
1. Bus status → "active"
2. Live location deleted
3. Trip marked as complete

---

## Frontend Implementation

### Driver Component
```typescript
// Get current stop index from live location
const currentStopIndex = routeStops?.findIndex(
  (stop) => stop.stopName === busLocation?.currentStop
) ?? 0;

// Mark checkpoint mutation
const markNextStop = useMutation({
  mutationFn: () => api.post("/api/driver/mark-next-stop", { 
    busId: dashboard?.assignedBus?.id 
  }),
  onSuccess: (response) => {
    const data = response.data.data;
    toast({ 
      title: `✅ Checkpoint Reached!`, 
      description: `Now at: ${data.currentStop}`,
      variant: "success" 
    });
    // Refresh data
    queryClient.invalidateQueries({ queryKey: ["busLocation"] });
  }
});

// Render checkpoints
{routeStops.map((stop, idx) => {
  const isCompleted = idx < currentStopIndex;
  const isCurrent = idx === currentStopIndex;
  const isPending = idx > currentStopIndex;
  
  return (
    <div className={isCurrent ? 'highlighted' : ''}>
      <div className={
        isCompleted ? 'bg-white' : 
        isCurrent ? 'bg-white/50 animate-pulse' : 
        'bg-white/20'
      }>
        {isCompleted && <CheckIcon />}
      </div>
      <p>{stop.stopName}</p>
      {isCurrent && <Badge>Current</Badge>}
      {isCompleted && <Badge>✓ Done</Badge>}
    </div>
  );
})}
```

### Student Component
```typescript
// Get live location with polling
const { data: liveLocation } = useBusLiveLocation(busId);

// Determine checkpoint states
{stops.map((stop, idx) => {
  const isCurrent = liveLocation?.currentStop === stop.stopName;
  const isNext = liveLocation?.nextStop === stop.stopName;
  const isPassed = stops.findIndex(
    s => s.stopName === liveLocation?.currentStop
  ) > idx;
  
  return (
    <div>
      <div className={
        isPassed ? 'bg-white' : 
        isCurrent ? 'bg-white/70 animate-pulse' : 
        isNext ? 'bg-white/40' : 
        'bg-white/20'
      } />
      <p>{stop.stopName}</p>
      {isCurrent && <Badge>🚌 Bus Here</Badge>}
      {isNext && <Badge>Next</Badge>}
      {isPassed && <span>✓</span>}
    </div>
  );
})}
```

---

## State Management

### Checkpoint States

| State | Condition | Driver View | Student View |
|-------|-----------|-------------|--------------|
| **Completed** | `idx < currentStopIndex` | White with ✓ | White with ✓ |
| **Current** | `idx === currentStopIndex` | Pulsing, highlighted | "Bus Here" badge |
| **Next** | `idx === currentStopIndex + 1` | Visible | "Next" badge |
| **Pending** | `idx > currentStopIndex` | Grayed out | Grayed out |

### Progress Calculation
```typescript
const progress = ((currentStopIndex + 1) / totalStops) * 100;
```

Example:
- Total stops: 5
- Current stop index: 2 (3rd stop)
- Progress: (2 + 1) / 5 * 100 = 60%

---

## Real-time Updates

### Polling Strategy
```typescript
// Frontend polls every 3 seconds
const { data: busLocation } = useQuery({
  queryKey: ["busLocation", busId],
  queryFn: () => api.get(`/api/buses/${busId}/live`),
  refetchInterval: 3000, // 3 seconds
});
```

### Update Flow
```
1. Driver marks checkpoint
   ↓
2. Backend updates live_locations table
   ↓
3. Frontend polls (3 sec interval)
   ↓
4. Student sees updated location
   ↓
5. Map marker moves
   ↓
6. Checkpoint list updates
```

---

## Validation & Error Handling

### Backend Validation
```typescript
// Check if bus exists
const [bus] = await db.select().from(buses).where(eq(buses.id, busId));
if (!bus) throw new Error("Bus not found");

// Check if route assigned
if (!bus.routeId) throw new Error("Bus has no route assigned");

// Check if location exists
const [location] = await db.select()
  .from(liveLocations)
  .where(eq(liveLocations.busId, busId));
if (!location) throw new Error("No live location found");

// Check if not at last stop
const currentIndex = stops.findIndex(s => s.stopName === location.currentStop);
if (currentIndex >= stops.length - 1) {
  return { success: true, message: "Already at last stop" };
}
```

### Frontend Error Handling
```typescript
const markNextStop = useMutation({
  mutationFn: () => api.post("/api/driver/mark-next-stop", { busId }),
  onSuccess: (response) => {
    // Show success toast
    toast({ title: "Checkpoint marked!", variant: "success" });
  },
  onError: (error) => {
    // Show error toast
    toast({ 
      title: "Failed to mark checkpoint", 
      description: error.message,
      variant: "destructive" 
    });
  }
});
```

---

## Testing the System

### Manual Test Flow

#### 1. Setup
```bash
# Start MySQL
docker-compose up -d

# Seed database
cd backend
bun run db:seed

# Start backend
bun run dev

# Start frontend (new terminal)
cd frontend
npm run dev
```

#### 2. Driver Test
```
1. Login as driver (driver@srm.edu.in / driver123)
2. Go to "Trip Control"
3. Click "Start Trip"
4. Verify:
   - Status shows "On Trip"
   - Current stop is "Main Gate"
   - Next stop is "Academic Block 1"
   - Progress bar at 20% (1/5)
5. Click "Mark Checkpoint Reached"
6. Verify:
   - Current stop is now "Academic Block 1"
   - Next stop is "Hostel Block A"
   - Progress bar at 40% (2/5)
   - First checkpoint has ✓ checkmark
7. Continue marking until last stop
8. Click "End Trip"
```

#### 3. Student Test
```
1. Login as student (student@srm.edu.in / student123)
2. Start demo trip or use existing trip
3. Click "Track Live"
4. Verify:
   - Map shows bus location
   - Checkpoints list shows progress
   - Current stop is highlighted
   - Completed stops have ✓
5. While driver marks checkpoints:
   - Watch map marker move
   - See checkpoint list update
   - Observe progress changes
```

---

## Performance Considerations

### Database Queries
- Use indexes on `bus_id` in `live_locations`
- Use indexes on `route_id` in `route_stops`
- Limit polling frequency to 3 seconds

### Frontend Optimization
- Use React Query for caching
- Invalidate queries only when needed
- Debounce rapid updates
- Use optimistic updates for better UX

### Scalability
- Current: Polling every 3 seconds
- Future: WebSocket for real-time push
- Consider: Redis for caching live locations
- Monitor: Database connection pool

---

## Future Enhancements

### Planned Features
1. **Auto-checkpoint**: GPS-based automatic marking
2. **Delay Tracking**: Calculate and show delays
3. **ETA Calculation**: Dynamic ETA based on traffic
4. **Checkpoint Photos**: Drivers can upload proof
5. **Student Notifications**: Push notifications for checkpoints
6. **Analytics**: Checkpoint completion rates
7. **Route Optimization**: Suggest better routes

### Technical Improvements
1. WebSocket for real-time updates
2. Offline support with service workers
3. GPS accuracy improvements
4. Battery optimization for mobile
5. Caching strategy for better performance

---

## Troubleshooting

### Issue: Checkpoints not updating
**Cause**: Driver not marking checkpoints
**Solution**: Driver must click "Mark Checkpoint Reached"

### Issue: Wrong checkpoint shown
**Cause**: Database out of sync
**Solution**: 
```sql
-- Check live_locations
SELECT * FROM live_locations WHERE bus_id = 1;

-- Check route_stops
SELECT * FROM route_stops WHERE route_id = 1 ORDER BY stop_order;

-- Verify current_stop matches a stop_name
```

### Issue: Progress bar stuck
**Cause**: Frontend not polling
**Solution**: Check browser console, refresh page

### Issue: Map not showing bus
**Cause**: Invalid coordinates in live_locations
**Solution**:
```sql
-- Verify coordinates are valid
SELECT lat, lng FROM live_locations WHERE bus_id = 1;

-- Should be decimal numbers, not 0 or NULL
```

---

**Last Updated**: April 28, 2026
**Version**: 1.0.0
**System**: SRM Drives Checkpoint System
