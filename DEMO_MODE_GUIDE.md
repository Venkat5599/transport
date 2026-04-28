# 🎮 Demo Mode - Automatic Bus Setup

## ✅ What's New

The system now **automatically creates demo data** when you login as a test driver or view buses as a student!

No need to manually create routes, stops, or buses anymore. Everything is set up automatically for testing.

---

## 🚀 How It Works

### Auto-Created Demo Data:

**Route**: Demo Campus Route
- Start: Main Gate
- End: Library
- Distance: 5.5 km
- Duration: 20 minutes

**Stops** (5 stops):
1. Main Gate (0 min)
2. Academic Block A (5 min)
3. Cafeteria (10 min)
4. Hostel Block (15 min)
5. Library (20 min)

**Bus**: Demo Campus Express
- Bus Number: DEMO-001
- Capacity: 40 seats
- Status: Active
- Assigned to: Test Driver

---

## 🎯 Quick Test (2 Minutes)

### Step 1: Test as Driver (30 seconds)

1. **Go to**: http://localhost:5173/login
2. **Click**: "Quick Driver Login" (orange button)
3. **Navigate to**: Trip Control
4. **You'll see**:
   - ✅ Bus: Demo Campus Express
   - ✅ Route: Demo Campus Route
   - ✅ GPS Status: Active
5. **Click**: "Start Trip"
6. ✅ **Success!** Trip started

### Step 2: Test as Student (1.5 minutes)

1. **Open new tab**: http://localhost:5173/login
2. **Click**: "Quick Student Login" (green button)
3. **Go to**: Search Buses or Dashboard
4. **You'll see**: Demo Campus Express listed
5. **Click**: "Track Live" or view bus details
6. **Watch**: Bus automatically moving through stops!
7. **Click**: "I'm Waiting at Main Gate"
8. **See**: Real-time distance and ETA updates

### Step 3: See Waiting Student (Driver View)

1. **Switch back to Driver tab**
2. **Go to**: Trip Control
3. **Scroll down**: See "Waiting Students" section
4. **You'll see**: Test Student waiting at Main Gate
5. **Watch**: Distance updates in real-time

---

## 🎨 Features

### Automatic Setup:
- ✅ Creates route with 5 stops
- ✅ Creates demo bus
- ✅ Assigns bus to test driver
- ✅ Initializes GPS coordinates
- ✅ Ready to start trip immediately

### Auto Simulation:
- ✅ Bus moves every 8 seconds
- ✅ Goes through all 5 stops
- ✅ Loops continuously
- ✅ Real-time location updates

### Student Features:
- ✅ See bus on map
- ✅ Mark as waiting
- ✅ Get proximity alerts
- ✅ Real-time distance/ETA

### Driver Features:
- ✅ Start trip instantly
- ✅ See waiting students
- ✅ Proximity indicators
- ✅ Route progress tracking

---

## 📱 What Students See

### Bus List:
```
Demo Campus Express
DEMO-001
Main Gate → Library
20 min • 5.5 km
40 seats available
```

### Live Tracking:
- 🗺️ Interactive map
- 🚌 Moving bus marker
- 📍 5 stop markers
- 🎮 "Simulating" badge
- 🟢 "LIVE" status

### Waiting Status:
```
✅ Waiting at Main Gate
Driver has been notified

Distance: 250m
ETA: ~2 min

🚌 Bus Approaching!
```

---

## 🔧 What Drivers See

### Trip Status:
```
Bus: Demo Campus Express
Route: Demo Campus Route
GPS Status: Active
Current Stop: Main Gate

[Start Trip Button]
```

### After Starting Trip:
```
Trip Status: On Trip

Route Progress:
✅ Main Gate (completed)
🔵 Academic Block A (current)
⚪ Cafeteria
⚪ Hostel Block
⚪ Library

Waiting Students:
🟢 Nearby (1)
  Test Student
  Main Gate
  250m away

[Mark Next Stop] [End Trip]
```

---

## 🧪 Testing Scenarios

### Scenario 1: Complete Journey
1. Driver starts trip
2. Student marks as waiting at stop 3 (Cafeteria)
3. Bus auto-moves: Main Gate → Academic Block → Cafeteria
4. Student sees: "Bus Approaching!" when < 500m
5. Driver sees: Student in "Nearby" list
6. Student boards (cancels waiting)

### Scenario 2: Multiple Students
1. Open 3 browser windows
2. Login as student in each
3. Each marks waiting at different stops
4. Driver sees all 3 sorted by distance
5. Each student gets individual alerts

### Scenario 3: Full Loop
1. Let bus complete full route (5 stops × 8 sec = 40 sec)
2. Bus returns to Main Gate
3. Continuous loop
4. Students can track throughout

---

## 🎯 No Manual Setup Required!

### Before (Old Way):
1. ❌ Login as admin
2. ❌ Create route manually
3. ❌ Add 5 stops with coordinates
4. ❌ Create bus manually
5. ❌ Assign route to bus
6. ❌ Assign driver to bus
7. ❌ Finally test...

### Now (Demo Mode):
1. ✅ Login as driver
2. ✅ Click "Start Trip"
3. ✅ Done! Everything auto-created

---

## 📊 Demo Data Details

### Route Coordinates:
```javascript
Main Gate:        12.9716, 77.5946
Academic Block:   12.9726, 77.5956
Cafeteria:        12.9736, 77.5966
Hostel Block:     12.9746, 77.5976
Library:          12.9756, 77.5986
```

### Distance Calculation:
- Between stops: ~1.1 km each
- Total route: 5.5 km
- Speed: 40 km/h (simulated)
- Time per stop: ~5 minutes

### Proximity Threshold:
- Nearby: < 500 meters
- Alert triggers: When bus within 500m
- Update frequency: Every 3 seconds

---

## 🔄 Reset Demo Data

If you want to reset and recreate demo data:

1. **Stop both servers** (Ctrl+C)
2. **Clear database**:
   ```bash
   # Connect to MySQL
   docker exec -it srm-drives-db mysql -u root -prootpassword srm_drives
   
   # Delete demo data
   DELETE FROM live_locations WHERE bus_id IN (SELECT id FROM buses WHERE bus_number = 'DEMO-001');
   DELETE FROM route_stops WHERE route_id IN (SELECT id FROM routes WHERE route_name = 'Demo Campus Route');
   DELETE FROM buses WHERE bus_number = 'DEMO-001';
   DELETE FROM routes WHERE route_name = 'Demo Campus Route';
   
   # Exit
   exit
   ```
3. **Restart servers**
4. **Login again** - Demo data recreated automatically!

---

## 🐛 Troubleshooting

### Issue: No bus showing for driver

**Solution**: 
- Refresh the page
- Demo data creates automatically on first load
- Check backend logs for errors

### Issue: Bus not moving

**Solution**:
- Go to student's live tracking page
- Auto-simulation starts automatically
- Look for "Simulating" badge

### Issue: Student not in driver's list

**Solution**:
- Student must click "I'm Waiting"
- Check if booking exists (demo creates automatically)
- Refresh driver's page

---

## ✅ Success Checklist

- [ ] Driver can login and see demo bus
- [ ] Driver can start trip successfully
- [ ] Student can see demo bus in list
- [ ] Student can view live tracking
- [ ] Bus moves automatically
- [ ] Student can mark as waiting
- [ ] Driver sees waiting student
- [ ] Proximity alerts work
- [ ] Distance calculations accurate

---

## 🎉 Benefits

### For Testing:
- ✅ Instant setup
- ✅ No manual data entry
- ✅ Consistent test data
- ✅ Easy to demonstrate

### For Development:
- ✅ Quick iterations
- ✅ Reliable test environment
- ✅ No database cleanup needed
- ✅ Works on fresh install

### For Demos:
- ✅ Professional presentation
- ✅ No setup time
- ✅ Predictable behavior
- ✅ Impressive features

---

**Demo Mode is Active! Start testing immediately! 🚀**

Just login as driver or student and everything works automatically!
