# 🧪 Complete Testing Guide - SRM Drives

## ✅ Fixes Applied

1. **Start Trip Fixed** - Test driver now gets assigned to first available bus
2. **Auto Bus Simulation** - Bus automatically moves when student views live tracking
3. **Quick Login for All Roles** - Student, Driver, and Admin quick login buttons

---

## 🚀 Step-by-Step Testing

### Step 1: Create Route and Bus (As Admin)

1. **Login as Admin**
   ```
   URL: http://localhost:5173/login
   Click: "Quick Admin Login" (blue button)
   ```

2. **Create a Route**
   - Go to: **Manage Routes**
   - Click: **"Add Route"** or **"Create Route"**
   - Fill in:
     ```
     Route Name: Campus Express
     Start Location: Main Gate
     End Location: Library
     Distance: 5 km
     Duration: 15 minutes
     ```
   - Click **Save**

3. **Add Stops to Route**
   - After creating route, add stops:
     ```
     Stop 1: Main Gate
     - Lat: 12.9716
     - Lng: 77.5946
     - Order: 1
     - ETA: 0 min

     Stop 2: Academic Block
     - Lat: 12.9726
     - Lng: 77.5956
     - Order: 2
     - ETA: 5 min

     Stop 3: Hostel
     - Lat: 12.9736
     - Lng: 77.5966
     - Order: 3
     - ETA: 10 min

     Stop 4: Library
     - Lat: 12.9746
     - Lng: 77.5976
     - Order: 4
     - ETA: 15 min
     ```

4. **Create a Bus**
   - Go to: **Manage Buses**
   - Click: **"Add Bus"** or **"Create Bus"**
   - Fill in:
     ```
     Bus Number: TN01AB1234
     Bus Name: Campus Express 1
     Capacity: 40
     Route: Campus Express (select from dropdown)
     Status: Active
     ```
   - Click **Save**
   - **Note the Bus ID** (usually 1 if it's your first bus)

---

### Step 2: Test Driver Flow

1. **Login as Driver**
   ```
   URL: http://localhost:5173/login
   Click: "Quick Driver Login" (orange button)
   ```

2. **Go to Trip Control**
   - Click: **"Trip Control"** in navigation
   - You should see:
     - Bus: Campus Express 1
     - Route: Campus Express
     - GPS Status: Active/Inactive
     - Current Stop: N/A

3. **Start Trip**
   - Click: **"Start Trip"** button
   - ✅ Success message: "Trip started!"
   - Bus status changes to "On Trip"
   - Location initialized at first stop

4. **View Waiting Students**
   - Scroll down to see "Waiting Students" card
   - Initially empty (no students waiting yet)

---

### Step 3: Test Student Flow with Auto Simulation

1. **Login as Student** (in new tab/window)
   ```
   URL: http://localhost:5173/login
   Click: "Quick Student Login" (green button)
   ```

2. **Search for Bus**
   - Go to: **"Search Buses"**
   - Or click: **"Track Live"** from dashboard
   - Find: Campus Express 1

3. **Start Live Tracking**
   - Click on the bus
   - Click: **"Track Live"** button
   - You'll see:
     - 🗺️ Map with route
     - 🚌 Bus marker
     - 📍 Stop markers
     - 🎮 "Simulating" badge (auto-simulation active)
     - 🟢 "LIVE" badge

4. **Watch Auto Simulation**
   - Bus automatically moves every 8 seconds
   - Updates through all stops:
     - Main Gate → Academic Block → Hostel → Library
   - Then loops back to start
   - Real-time map updates
   - Distance and ETA calculations

5. **Mark as Waiting**
   - Click: **"I'm Waiting at Main Gate"** button
   - ✅ Confirmation: "Marked as Waiting"
   - See waiting status card with:
     - Your location
     - Distance to bus
     - ETA
     - Real-time updates

6. **Get Proximity Alerts**
   - As bus approaches (within 500m):
     - 🚌 Notification: "Bus Approaching!"
     - Distance shown in meters
     - Green highlight when nearby

---

### Step 4: Driver Sees Waiting Student

1. **Switch to Driver Tab**
   - Go back to driver's Trip Control page
   - Scroll to "Waiting Students" section

2. **View Student Info**
   - See student card with:
     - Name: Test Student
     - Stop: Main Gate
     - Distance: XXX m
     - ETA: X min
   - Color coding:
     - 🟢 Green = Nearby (< 500m)
     - 🔵 Blue = Upcoming (> 500m)

3. **Watch Real-time Updates**
   - Distance updates every 3 seconds
   - Student moves between "Upcoming" and "Nearby" sections
   - Animated alerts for nearby students

---

## 🎯 Testing Scenarios

### Scenario 1: Complete Journey

1. Admin creates route and bus
2. Driver starts trip
3. Student marks as waiting at stop 2
4. Bus auto-simulates from stop 1
5. Student sees bus approaching
6. Driver sees student in "Upcoming" list
7. Bus reaches stop 2
8. Student gets "Bus Approaching!" alert
9. Driver sees student in "Nearby" list
10. Student boards (can cancel waiting)

### Scenario 2: Multiple Students

1. Open 3 browser windows
2. Login as student in each (use different emails if needed)
3. Each marks waiting at different stops
4. Driver sees all 3 students
5. Students sorted by proximity
6. Each gets individual notifications

### Scenario 3: Cancel Waiting

1. Student marks as waiting
2. Driver sees student
3. Student clicks "Cancel Waiting"
4. Student removed from driver's list
5. No more proximity updates

---

## 🔍 What to Look For

### Student View:
- ✅ Bus marker moves on map
- ✅ "Simulating" badge visible
- ✅ Distance decreases as bus approaches
- ✅ ETA updates in real-time
- ✅ Proximity alert when < 500m
- ✅ Smooth animations

### Driver View:
- ✅ Waiting students list updates
- ✅ Distance calculations accurate
- ✅ Students sorted by proximity
- ✅ Color coding correct
- ✅ Auto-refresh working

### Admin View:
- ✅ Can create routes with stops
- ✅ Can create buses
- ✅ Can assign routes to buses
- ✅ Bus simulator works

---

## 🐛 Troubleshooting

### Issue: "Start Trip" fails

**Check:**
- Is there a bus created?
- Does the bus have a route assigned?
- Does the route have stops?

**Solution:**
- Create route first
- Add stops to route
- Create bus and assign route
- Try starting trip again

### Issue: No bus movement in live tracking

**Check:**
- Is the route created with stops?
- Are stop coordinates valid?
- Is simulation enabled?

**Solution:**
- Verify route has at least 2 stops
- Check browser console for errors
- Refresh the page

### Issue: Student not appearing in driver's list

**Check:**
- Did student click "I'm Waiting"?
- Is the bus ID correct?
- Is there an active booking?

**Solution:**
- Student must mark as waiting
- Check browser console
- Verify API calls in Network tab

### Issue: Distance not updating

**Check:**
- Is auto-simulation running?
- Are coordinates valid?
- Is the page refreshing?

**Solution:**
- Look for "Simulating" badge
- Check bus location updates
- Verify API responses

---

## 📊 Expected Behavior

### Auto Simulation:
- **Interval**: 8 seconds per stop
- **Speed**: 40 km/h (simulated)
- **Loop**: Continuous (restarts at end)
- **Updates**: Real-time via API

### Proximity Detection:
- **Threshold**: 500 meters
- **Calculation**: Haversine formula
- **Update Rate**: 3 seconds
- **Accuracy**: ±50 meters

### Notifications:
- **Waiting Confirmed**: Immediate
- **Bus Approaching**: When < 500m
- **Distance Updates**: Every 3 seconds
- **ETA Calculation**: Based on 40 km/h

---

## 🎮 Quick Test Commands

### Test All Features in 5 Minutes:

```bash
# 1. Admin Setup (2 min)
- Login as admin
- Create route with 4 stops
- Create bus with route

# 2. Driver Test (1 min)
- Login as driver
- Start trip
- Check waiting students (empty)

# 3. Student Test (2 min)
- Login as student
- Go to live tracking
- Mark as waiting
- Watch bus move
- Get proximity alert
```

---

## 📝 Test Checklist

### Admin:
- [ ] Can login with quick login
- [ ] Can create route
- [ ] Can add stops to route
- [ ] Can create bus
- [ ] Can assign route to bus
- [ ] Bus simulator works

### Driver:
- [ ] Can login with quick login
- [ ] Can see assigned bus
- [ ] Can start trip
- [ ] Can see waiting students
- [ ] Proximity updates work
- [ ] Can mark next stop
- [ ] Can end trip

### Student:
- [ ] Can login with quick login
- [ ] Can search buses
- [ ] Can view live tracking
- [ ] Auto-simulation works
- [ ] Can mark as waiting
- [ ] Proximity alerts work
- [ ] Can cancel waiting
- [ ] Distance/ETA accurate

---

## 🎉 Success Criteria

✅ **All features working when:**
1. Admin can create complete route with stops
2. Driver can start trip successfully
3. Student sees bus moving automatically
4. Student can mark as waiting
5. Driver sees waiting student
6. Proximity alerts trigger correctly
7. Distance calculations are accurate
8. All quick logins work

---

## 📞 Need Help?

**Check:**
1. Browser console (F12) for errors
2. Network tab for API calls
3. Backend terminal for logs
4. Database has data (routes, buses, stops)

**Common Issues:**
- Missing route stops → Create stops first
- No bus assigned → Assign route to bus
- Simulation not starting → Check route has stops
- Distance not updating → Verify coordinates

---

**Happy Testing! 🚌💨**
