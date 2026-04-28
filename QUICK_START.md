# SRM Drives - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Start the System
```bash
# Terminal 1 - Start MySQL (if not running)
docker-compose up -d

# Terminal 2 - Start Backend
cd backend
bun run dev

# Terminal 3 - Start Frontend
cd frontend
npm run dev
```

**URLs:**
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- MySQL: localhost:3306

---

## 👨‍✈️ For Drivers - Complete Flow

### 1. Login as Driver
1. Go to http://localhost:5173
2. Click **"Driver Login"** button (next to Student Login)
3. Use Quick Login or enter:
   - Email: `driver@srm.edu.in`
   - Password: `driver123`

### 2. Select Your Trip
1. After login, you'll see the Driver Dashboard
2. Click **"Select Trip"** button
3. Enter your route:
   - **From**: Main Gate
   - **To**: Library
4. Click **"Find Route"**
5. You'll see:
   - Route details
   - All checkpoints (5 stops)
   - Distance and duration
6. Click **"Start Trip with 5 Checkpoints"**

### 3. Manage Your Trip
1. You'll be redirected to **Trip Control** page
2. You'll see:
   - Current stop: Main Gate
   - Next stop: Academic Block 1
   - All 5 checkpoints listed
   - Progress bar at 20% (1/5)

### 4. Mark Checkpoints
As you reach each stop:
1. Click **"Mark Checkpoint Reached"** button
2. System will:
   - ✅ Mark current stop as completed
   - 🚌 Move to next stop
   - 📍 Update your location on map
   - 📊 Update progress bar
3. Students tracking your bus will see:
   - Your updated location on map
   - Checkpoint progress
   - Which stops you've completed

### 5. Complete the Trip
1. Continue marking checkpoints until you reach the last stop
2. Progress bar will show 100%
3. Click **"End Trip"** button
4. Bus status returns to "Available"

---

## 👨‍🎓 For Students - Track the Bus

### 1. Login as Student
1. Go to http://localhost:5173
2. Click **"Student Login"** button
3. Use Quick Login or enter:
   - Email: `student@srm.edu.in`
   - Password: `student123`

### 2. Find Active Buses
**Option A: Use Demo Trip**
1. On Student Dashboard, click **"Start Demo Trip"**
2. Click **"Track Live"**

**Option B: Search for Buses**
1. Click **"Search Buses"**
2. Enter:
   - From: Main Gate
   - To: Library
3. Click **"Search"**
4. Click **"Track Live"** on any active bus

### 3. View Live Tracking
You'll see:
- **Map View** (left side):
  - 🚌 Blue bus icon = current bus location
  - 🟢 Green dots = checkpoint stops
  - Blue line = route path
  - Map auto-centers on bus

- **Checkpoint Progress** (right side):
  - ✓ White checkmarks = completed stops
  - 🚌 "Bus Here" badge = current location
  - "Next" badge = upcoming stop
  - Grayed out = pending stops

- **Real-time Status**:
  - Current location
  - Heading to (next stop)
  - Speed
  - Last updated time

### 4. Mark Yourself as Waiting
1. On live tracking page
2. Click **"I'm Waiting at [Stop Name]"**
3. Driver will see you in their waiting students list
4. You'll get proximity alert when bus is within 500m

---

## 🎯 Complete Demo Scenario

### Scenario: Driver picks up student from Main Gate to Library

**Driver Side:**
1. Login as driver
2. Select Trip: Main Gate → Library
3. Start trip (bus at Main Gate)
4. Mark checkpoint: Academic Block 1
5. Mark checkpoint: Hostel Block A
6. Mark checkpoint: Food Court
7. Mark checkpoint: Library
8. End trip

**Student Side:**
1. Login as student
2. Search buses: Main Gate → Library
3. Click "Track Live" on driver's bus
4. Watch bus move through checkpoints:
   - ✓ Main Gate (completed)
   - 🚌 Academic Block 1 (current)
   - Next: Hostel Block A
   - Pending: Food Court
   - Pending: Library
5. Mark as waiting at Hostel Block A
6. Get notification when bus approaches
7. Board the bus

---

## 📍 Checkpoint System Explained

### What Happens When Driver Marks a Checkpoint?

**Backend:**
```
1. Driver clicks "Mark Checkpoint Reached"
2. System finds current stop in route
3. Gets next stop coordinates
4. Updates live_locations table:
   - lat/lng → next stop coordinates
   - current_stop → next stop name
   - next_stop → stop after that
5. Returns success with updated info
```

**Frontend (Student View):**
```
1. Student's page polls every 3 seconds
2. Gets updated bus location
3. Map marker moves to new position
4. Checkpoint list updates:
   - Previous stop gets ✓ checkmark
   - Current stop gets 🚌 badge
   - Next stop gets "Next" badge
5. Progress bar updates
```

### Checkpoint States

| State | Driver View | Student View | Description |
|-------|-------------|--------------|-------------|
| **Completed** | ✓ Done (white) | ✓ (white) | Bus passed this stop |
| **Current** | Current badge, pulsing | 🚌 Bus Here | Bus is here now |
| **Next** | Highlighted | Next badge | Bus heading here |
| **Pending** | Grayed out | Grayed out | Not reached yet |

---

## 🗺️ Map Features

### What You See on the Map

**For Students:**
- 🚌 **Blue Bus Icon**: Real-time bus location
- 🟢 **Green Dots**: All checkpoint stops
- **Blue Line**: Route path connecting stops
- **Popup**: Click bus for speed and current stop info

**Map Behavior:**
- Auto-centers on bus location
- Updates every 3 seconds
- Smooth marker movement
- Zoom controls (+/-)

---

## 🔄 Real-time Updates

### How Live Tracking Works

```
Driver marks checkpoint
    ↓
Backend updates database
    ↓
Student page polls (3 sec)
    ↓
Gets new location
    ↓
Map updates
    ↓
Checkpoints update
    ↓
Progress bar updates
```

**Update Frequency:**
- Bus location: Every 3 seconds
- Checkpoint status: Instant (on mark)
- Waiting students: Every 3 seconds
- Map refresh: Every 3 seconds

---

## 🎮 Testing the System

### Quick Test (5 minutes)

1. **Open 2 browser windows:**
   - Window 1: Driver (http://localhost:5173)
   - Window 2: Student (http://localhost:5173)

2. **Window 1 (Driver):**
   ```
   Login → Select Trip → Start Trip → Mark checkpoints
   ```

3. **Window 2 (Student):**
   ```
   Login → Track Live → Watch bus move
   ```

4. **Observe:**
   - Driver marks checkpoint
   - Within 3 seconds, student sees update
   - Map marker moves
   - Checkpoint list updates
   - Progress bar increases

---

## 🐛 Troubleshooting

### Bus Not Moving on Map
**Problem**: Student sees map but bus doesn't move
**Solution**:
1. Driver must click "Mark Checkpoint Reached"
2. Wait 3 seconds for update
3. Refresh student page if needed

### Checkpoints Not Updating
**Problem**: Checkpoint list not changing
**Solution**:
1. Check if trip is started (driver side)
2. Verify internet connection
3. Check browser console for errors
4. Refresh the page

### Can't Start Trip
**Problem**: Driver can't start trip
**Solution**:
1. Ensure bus is assigned (check dashboard)
2. Ensure route is selected
3. Check if trip is already active
4. Try logging out and back in

### Map Not Loading
**Problem**: Map shows blank
**Solution**:
1. Check internet connection (map tiles need internet)
2. Verify route has valid GPS coordinates
3. Clear browser cache
4. Try different browser

---

## 📊 Database Queries for Testing

### Check Current Trip Status
```sql
-- See active trips
SELECT b.bus_number, b.status, ll.current_stop, ll.next_stop
FROM buses b
LEFT JOIN live_locations ll ON b.id = ll.bus_id
WHERE b.status = 'on_trip';
```

### View All Checkpoints for a Route
```sql
-- See route stops
SELECT rs.stop_name, rs.stop_order, rs.lat, rs.lng, rs.eta_minutes
FROM route_stops rs
WHERE rs.route_id = 1
ORDER BY rs.stop_order;
```

### Check Bus Location
```sql
-- Current bus position
SELECT * FROM live_locations WHERE bus_id = 1;
```

---

## 🎯 Key Features Summary

### For Drivers:
✅ Select trip from → to
✅ See all checkpoints before starting
✅ Mark checkpoints as reached
✅ Visual progress tracking
✅ See waiting students
✅ Proximity alerts for students

### For Students:
✅ Search buses by route
✅ Live bus tracking on map
✅ See checkpoint progress
✅ Mark as waiting at stops
✅ Get proximity notifications
✅ Real-time updates every 3 seconds

---

## 📞 Support

### Need Help?
1. Check this guide first
2. Review USER_GUIDE.md for detailed instructions
3. Check CHECKPOINT_SYSTEM.md for technical details
4. Review DATABASE_SCHEMA.md for database info

### Common Questions

**Q: How often does the map update?**
A: Every 3 seconds automatically

**Q: Can driver skip checkpoints?**
A: No, must mark them in order

**Q: How many checkpoints can a route have?**
A: Unlimited, but typically 5-10 stops

**Q: Do students need to refresh to see updates?**
A: No, updates happen automatically

---

**Last Updated**: April 28, 2026
**Version**: 1.0.0
**System**: SRM Drives Bus Tracking System
