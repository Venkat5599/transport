# 🚌 Mock Simulation Feature - Student & Driver Interaction

## ✅ Feature Overview

A real-time simulation system where:
- **Students** can mark themselves as waiting at bus stops
- **Drivers** can see which students are waiting and their proximity
- **Real-time notifications** when bus approaches student location
- **Mock bus movement** for testing the entire flow

---

## 🎯 How It Works

### For Students:

1. **Track a Bus**
   - Go to Live Tracking page for any bus
   - See the bus location on the map

2. **Mark as Waiting**
   - Click "I'm Waiting at [Stop Name]" button
   - System notifies the driver
   - Shows your waiting status with live updates

3. **Get Proximity Alerts**
   - When bus is within 500m, you get a notification
   - See real-time distance and ETA
   - "Bus is approaching!" alert when nearby

4. **Cancel Waiting**
   - Click "Cancel Waiting" to remove your status

### For Drivers:

1. **View Waiting Students**
   - Open Trip Control page
   - See list of all students waiting for your bus

2. **Proximity Indicators**
   - **Nearby Students** (within 500m) - shown in green with alert
   - **Upcoming Students** - shown with distance and ETA

3. **Student Information**
   - Student name
   - Stop location
   - Distance from bus
   - Estimated time to reach

---

## 🔑 Quick Login Credentials

### Admin:
- **Email**: `admin@srm.edu.in`
- **Password**: `admin123`
- **Quick Login**: Click "Quick Admin Login" button

### Student (Test Account):
- **Email**: `student@srm.edu.in`
- **Password**: `student123`
- **Quick Login**: Click "Quick Student Login" button

### Driver (Test Account):
- **Email**: `driver@srm.edu.in`
- **Password**: `driver123`
- **Quick Login**: Click "Quick Driver Login" button

---

## 🎮 Testing the Simulation

### Step 1: Setup (As Admin)

1. Login as Admin: http://localhost:5173/login
2. Click "Quick Admin Login"
3. Go to "Manage Routes"
4. Create a route with multiple stops:
   ```
   Route Name: Campus Route 1
   Start: Main Gate
   End: Library
   Stops:
   - Main Gate (Lat: 12.9716, Lng: 77.5946)
   - Academic Block (Lat: 12.9726, Lng: 77.5956)
   - Hostel (Lat: 12.9736, Lng: 77.5966)
   - Library (Lat: 12.9746, Lng: 77.5976)
   ```

5. Go to "Manage Buses"
6. Create a bus and assign the route:
   ```
   Bus Number: TN01AB1234
   Bus Name: Campus Express 1
   Capacity: 40
   Route: Campus Route 1
   ```

7. Assign driver to bus (if you have registered drivers)

### Step 2: Start Bus Simulation

1. Stay on Admin Dashboard
2. Scroll down to "Bus Movement Simulator"
3. Enter:
   - **Bus ID**: (the ID of bus you created, e.g., 1)
   - **Route ID**: (the ID of route you created, e.g., 1)
4. Click "Start Simulation"
5. Bus will automatically move through stops every 10 seconds

### Step 3: Test as Student

1. Open a new browser tab/window (or incognito)
2. Go to: http://localhost:5173/login
3. Click "Quick Student Login"
4. Go to "Search Buses" or "Live Tracking"
5. Select the bus you created
6. Click "Track Live"
7. Click "I'm Waiting at [Stop Name]"
8. Watch the real-time updates:
   - Distance to bus
   - ETA
   - Proximity alerts

### Step 4: Test as Driver

1. Open another browser tab/window
2. Go to: http://localhost:5173/login
3. Click "Quick Driver Login"
4. Go to "Trip Control"
5. See the waiting student in the list
6. Watch proximity updates as bus moves

---

## 📱 Features Breakdown

### Student Features:

#### Waiting Button Component
- **Location**: Live Tracking page
- **States**:
  - Not Waiting (Blue button)
  - Waiting (Green card with status)
  - Bus Nearby (Animated alert)

#### Real-time Updates
- Distance to bus (in meters)
- ETA (in minutes)
- Proximity alerts
- Auto-refresh every 3 seconds

#### Notifications
- "Marked as Waiting" confirmation
- "Bus Approaching!" when within 500m
- Distance and ETA updates

### Driver Features:

#### Waiting Students List
- **Location**: Trip Control page
- **Sections**:
  - Nearby Students (< 500m) - Priority
  - Upcoming Students - With ETA

#### Student Cards Show:
- Student name (with avatar)
- Stop location
- Distance from bus
- ETA to reach
- Color-coded by proximity

#### Auto-refresh
- Updates every 3 seconds
- Real-time proximity calculation
- Automatic sorting by distance

---

## 🔧 API Endpoints

### Student Endpoints:

```
POST /api/simulation/student/waiting
Body: { studentId, bookingId, stopName }
Response: { success, data: { waitingStatus } }
```

```
DELETE /api/simulation/student/waiting/:studentId
Response: { success, message }
```

```
GET /api/simulation/student/waiting/:studentId
Response: { success, data: waitingStatus }
```

### Driver Endpoints:

```
GET /api/simulation/driver/waiting-students/:busId
Response: { success, data: [waitingStudents] }
```

### Proximity Check:

```
GET /api/simulation/proximity/:busId/:studentId
Response: { 
  success, 
  data: { 
    isNear: boolean,
    distance: number (meters),
    eta: number (minutes)
  }
}
```

### Bus Simulation:

```
POST /api/simulation/simulate-bus/:busId
Body: { routeId }
Response: { success, data: { totalStops } }
```

---

## 🎨 UI Components

### StudentWaitingButton
**Path**: `frontend/src/components/simulation/StudentWaitingButton.tsx`

**Props**:
- `studentId`: number
- `bookingId`: number
- `stopName`: string
- `busId`: number

**Features**:
- Toggle waiting status
- Show proximity alerts
- Real-time distance updates
- Animated notifications

### WaitingStudentsList
**Path**: `frontend/src/components/simulation/WaitingStudentsList.tsx`

**Props**:
- `busId`: number

**Features**:
- List all waiting students
- Group by proximity (nearby/upcoming)
- Show distance and ETA
- Auto-refresh every 3 seconds

### BusSimulator
**Path**: `frontend/src/components/simulation/BusSimulator.tsx`

**Features**:
- Start bus movement simulation
- Input bus ID and route ID
- Automatic stop progression
- Testing tool for admins

---

## 🧪 Testing Scenarios

### Scenario 1: Single Student Waiting

1. Admin starts bus simulation
2. Student marks as waiting at stop 2
3. Bus moves from stop 1 → stop 2
4. Student sees:
   - Distance decreasing
   - ETA updating
   - "Bus Approaching!" alert
5. Driver sees:
   - Student in "Upcoming" list
   - Student moves to "Nearby" list
   - Distance updates in real-time

### Scenario 2: Multiple Students

1. Login as 3 different students (use different browsers)
2. Each marks waiting at different stops
3. Driver sees all 3 students
4. Students sorted by proximity
5. Each student gets individual notifications

### Scenario 3: Cancel Waiting

1. Student marks as waiting
2. Driver sees student in list
3. Student clicks "Cancel Waiting"
4. Student disappears from driver's list
5. No more proximity updates

---

## 📊 Distance Calculation

Uses **Haversine Formula** for accurate distance:

```typescript
calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
}
```

**Proximity Threshold**: 500 meters (0.5 km)

---

## 🎯 Use Cases

### Real-World Applications:

1. **Campus Shuttle System**
   - Students wait at designated stops
   - Drivers know where to stop
   - Reduces wait time

2. **School Bus Tracking**
   - Parents mark child as waiting
   - Driver sees all pickup points
   - Safety and accountability

3. **Corporate Transport**
   - Employees mark attendance
   - Route optimization
   - Capacity planning

4. **Public Transit**
   - Passenger demand tracking
   - Dynamic routing
   - Service optimization

---

## 🔔 Notification System

### Student Notifications:

1. **Waiting Confirmed**
   - Title: "✅ Marked as Waiting"
   - Description: "Driver will be notified"

2. **Bus Approaching**
   - Title: "🚌 Bus Approaching!"
   - Description: "Your bus is [distance]m away"
   - Trigger: When distance < 500m

### Driver Notifications:

- Visual indicators in UI
- Color-coded proximity (green for nearby)
- Animated pulse for urgent pickups

---

## 🚀 Future Enhancements

### Planned Features:

1. **Push Notifications**
   - Browser notifications
   - SMS alerts
   - Email notifications

2. **Voice Announcements**
   - "Next stop: [Stop Name]"
   - "[X] students waiting"

3. **Route Optimization**
   - Skip stops with no waiting students
   - Dynamic routing based on demand

4. **Analytics Dashboard**
   - Most used stops
   - Peak waiting times
   - Average wait duration

5. **QR Code Check-in**
   - Scan QR at stop to mark waiting
   - Automatic location detection

6. **Capacity Management**
   - Show bus occupancy
   - Alert when bus is full
   - Suggest alternative buses

---

## 🐛 Troubleshooting

### Issue: Student not appearing in driver's list

**Solution**:
- Check if student has active booking
- Verify bus ID matches
- Ensure waiting status is active
- Check browser console for errors

### Issue: Distance not updating

**Solution**:
- Verify bus simulation is running
- Check live location updates
- Ensure route has valid coordinates
- Refresh the page

### Issue: No proximity alerts

**Solution**:
- Check if distance < 500m
- Verify notification permissions
- Look for toast notifications
- Check browser console

### Issue: Quick login not working

**Solution**:
- Ensure NODE_ENV is "development"
- Check backend logs
- Verify test credentials match
- Try manual login first

---

## 📝 Code Structure

```
backend/
├── src/
│   ├── services/
│   │   └── simulation.service.ts    # Core simulation logic
│   └── routes/
│       └── simulation.routes.ts     # API endpoints

frontend/
├── src/
│   ├── components/
│   │   └── simulation/
│   │       ├── StudentWaitingButton.tsx    # Student UI
│   │       ├── WaitingStudentsList.tsx     # Driver UI
│   │       └── BusSimulator.tsx            # Admin testing tool
│   └── pages/
│       ├── student/
│       │   └── LiveTracking.tsx            # Updated with waiting button
│       └── driver/
│           └── TripControl.tsx             # Updated with students list
```

---

## ✅ Testing Checklist

- [ ] Admin can start bus simulation
- [ ] Student can mark as waiting
- [ ] Driver sees waiting student
- [ ] Distance updates in real-time
- [ ] Proximity alerts work
- [ ] Student can cancel waiting
- [ ] Multiple students work correctly
- [ ] Quick login buttons work for all roles
- [ ] Notifications appear correctly
- [ ] UI is responsive on mobile

---

**Simulation Feature is Ready! 🎉**

Test it now by following the step-by-step guide above!
