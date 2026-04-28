# SRM Drives - User Guide

## Quick Start Guide

### 🎯 For Students

#### 1. Login
- Go to `http://localhost:5173`
- Click "Student Login" or use Quick Login button
- **Test Credentials**: `student@srm.edu.in` / `student123`

#### 2. Search for Buses
- Click "Search Buses" in navigation
- Enter your starting point (e.g., "Main Gate")
- Enter your destination (e.g., "Library")
- Click "Search" to see available buses

#### 3. Track Live Bus
- From search results, click "Track Live" on any active bus
- See real-time bus location on the map
- View checkpoint progress in the sidebar
- See which stops the bus has passed and which are upcoming

#### 4. Mark Yourself as Waiting
- On the live tracking page, click "I'm Waiting at [Stop Name]"
- The driver will be notified of your presence
- You'll get proximity alerts when the bus is nearby (< 500m)

#### 5. View Checkpoints
- The right sidebar shows all trip checkpoints
- ✓ Checkmarks indicate completed stops
- 🚌 "Bus Here" badge shows current location
- "Next" badge shows the upcoming stop

---

### 🚗 For Drivers

#### 1. Login
- Go to `http://localhost:5173`
- Click "Driver Login" or use Quick Login button
- **Test Credentials**: `driver@srm.edu.in` / `driver123`

#### 2. Start a Trip
- Go to "Trip Control" from the dashboard
- Review your assigned bus and route
- Click "Start Trip" button
- GPS tracking will automatically start

#### 3. Mark Checkpoints
- As you reach each stop, click "Mark Checkpoint Reached"
- The system will:
  - Update your current location
  - Move to the next checkpoint
  - Notify waiting students
  - Update the progress bar

#### 4. View Checkpoint Progress
- See all route checkpoints in the sidebar
- ✓ Completed checkpoints are marked with checkmarks
- Current checkpoint is highlighted
- Progress bar shows overall trip completion

#### 5. See Waiting Students
- View list of students waiting at stops
- "Nearby" section shows students within 500m
- "Upcoming" section shows students at future stops
- Distance and ETA displayed for each student

#### 6. End Trip
- When you reach the final checkpoint, click "End Trip"
- This will:
  - Mark the bus as available
  - Clear live location data
  - Stop GPS tracking

---

### 👨‍💼 For Admins

#### 1. Login
- Go to `http://localhost:5173`
- Click "Admin Login" or use Quick Login button
- **Test Credentials**: `admin@srm.edu.in` / `admin123`

#### 2. Manage Routes
- Go to "Routes" from admin dashboard
- Click "Add Route" to create new routes
- Add route details:
  - Route name
  - Start location
  - End location
  - Distance and duration
- Add stops with GPS coordinates

#### 3. Manage Buses
- Go to "Buses" from admin dashboard
- Click "Add Bus" to register new buses
- Enter bus details:
  - Bus number (unique)
  - Bus name
  - Capacity
  - Assign route
  - Assign driver

#### 4. Manage Drivers
- Go to "Drivers" from admin dashboard
- Click "Add Driver" to register new drivers
- Enter driver details:
  - Name, email, phone
  - License number
  - Create login credentials

#### 5. View Analytics
- Go to "Analytics" from admin dashboard
- View system statistics:
  - Total students, drivers, buses
  - Active trips
  - Booking statistics
  - Route utilization

---

## 🎮 Demo Mode

### Quick Demo Trip
1. Login as student
2. Click "Start Demo Trip" on the dashboard
3. This automatically:
   - Creates a demo route with 5 stops
   - Creates a demo bus
   - Starts the trip
   - Begins auto-simulation

4. Click "Track Live" to see the bus moving
5. Bus automatically moves through stops every 8 seconds

---

## 📍 Checkpoint System Explained

### What are Checkpoints?
Checkpoints are the stops along a bus route. They help:
- Track bus progress in real-time
- Provide accurate ETAs to students
- Ensure drivers follow the designated route
- Enable proximity-based notifications

### How Checkpoints Work

#### For Drivers:
1. **Start Trip**: Bus is positioned at the first checkpoint
2. **Mark Checkpoint**: When you reach a stop, mark it as reached
3. **Auto-Update**: System updates your location to that checkpoint
4. **Progress**: Move through all checkpoints sequentially
5. **End Trip**: Complete the trip after the final checkpoint

#### For Students:
1. **View Progress**: See which checkpoints the bus has passed
2. **Current Location**: See where the bus is right now
3. **Next Stop**: See where the bus is heading
4. **ETA**: Estimated time to reach each checkpoint
5. **Notifications**: Get alerts when bus approaches your stop

### Checkpoint States

| State | Driver View | Student View | Description |
|-------|-------------|--------------|-------------|
| **Completed** | ✓ Done (white) | ✓ (white) | Bus has passed this stop |
| **Current** | Current badge | 🚌 Bus Here | Bus is at this stop now |
| **Next** | Highlighted | Next badge | Bus heading here next |
| **Pending** | Grayed out | Grayed out | Bus hasn't reached yet |

---

## 🗺️ Live Tracking Features

### Map View
- **Blue Line**: Route path connecting all stops
- **Green Dots**: Stop locations
- **Blue Bus Icon**: Current bus location
- **Auto-Center**: Map automatically centers on bus

### Real-time Updates
- Location updates every 3 seconds
- Checkpoint progress updates instantly
- Waiting student notifications in real-time
- Proximity alerts when bus is nearby

### Student Features
- Mark yourself as waiting at any stop
- Get notified when bus is within 500m
- See ETA to your stop
- View all checkpoints and progress

### Driver Features
- See all waiting students
- Proximity indicators for nearby students
- One-click checkpoint marking
- Progress tracking with percentage

---

## 🔔 Notification System

### Student Notifications
- **Bus Approaching**: When bus is within 500m of your stop
- **Checkpoint Reached**: When bus reaches your waiting stop
- **Trip Started**: When your booked bus starts its trip

### Driver Notifications
- **Student Waiting**: When a student marks themselves as waiting
- **Checkpoint Marked**: Confirmation when you mark a checkpoint
- **Final Stop**: Alert when you reach the last checkpoint

---

## 💡 Tips & Best Practices

### For Students
- ✅ Mark yourself as waiting 5-10 minutes before bus arrival
- ✅ Keep the live tracking page open for real-time updates
- ✅ Check checkpoint progress to know exact bus location
- ✅ Cancel "waiting" status if you leave the stop

### For Drivers
- ✅ Start trip before leaving the first stop
- ✅ Mark each checkpoint as you reach it (don't skip)
- ✅ Check waiting students list regularly
- ✅ End trip only after reaching the final checkpoint

### For Admins
- ✅ Create routes with accurate GPS coordinates
- ✅ Add sufficient stops for better tracking
- ✅ Assign drivers to buses before trips
- ✅ Monitor analytics for system optimization

---

## 🐛 Troubleshooting

### Bus Not Moving on Map
**Problem**: Bus location not updating
**Solutions**:
1. Check if trip is started (driver must click "Start Trip")
2. Verify GPS permissions are enabled
3. Refresh the page
4. Check if demo simulation is running

### Checkpoints Not Updating
**Problem**: Checkpoint status not changing
**Solutions**:
1. Driver must click "Mark Checkpoint Reached"
2. Check internet connection
3. Verify bus has an assigned route
4. Refresh the page

### Can't See Waiting Students
**Problem**: Driver can't see waiting students list
**Solutions**:
1. Ensure trip is active
2. Students must mark themselves as waiting
3. Check if bus has correct route assigned
4. Refresh the page

### Map Not Loading
**Problem**: Map shows blank or doesn't load
**Solutions**:
1. Check internet connection (map tiles need internet)
2. Verify route has valid GPS coordinates
3. Clear browser cache
4. Try a different browser

---

## 📱 Mobile Usage

### Responsive Design
- All features work on mobile devices
- Touch-friendly buttons and controls
- Optimized map view for small screens
- Bottom navigation on mobile

### Mobile Tips
- Use landscape mode for better map view
- Enable location services for accurate tracking
- Keep screen on during active tracking
- Use WiFi for better map loading

---

## 🔐 Security & Privacy

### Data Protection
- Passwords are hashed using bcrypt
- JWT tokens for secure authentication
- Role-based access control
- SQL injection prevention via ORM

### Privacy
- Location data only shared during active trips
- Student waiting status is temporary
- Trip history is private to users
- Admin access is logged

---

## 📊 System Requirements

### For Users
- **Browser**: Chrome, Firefox, Safari, Edge (latest versions)
- **Internet**: Stable connection for real-time updates
- **Screen**: Minimum 320px width (mobile supported)

### For Deployment
- **Backend**: Bun runtime, Node.js 18+
- **Database**: MySQL 8.0
- **Frontend**: Node.js 18+, npm/bun
- **Docker**: For MySQL container

---

## 🆘 Support

### Getting Help
1. Check this user guide first
2. Review the README.md for technical details
3. Check DATABASE_SCHEMA.md for database info
4. Contact system administrator

### Reporting Issues
When reporting issues, include:
- User role (student/driver/admin)
- What you were trying to do
- What happened vs. what you expected
- Screenshots if possible
- Browser and device information

---

## 🎓 Learning Resources

### Understanding the System
- **Routes**: Predefined paths with multiple stops
- **Checkpoints**: Individual stops along a route
- **Live Tracking**: Real-time GPS location updates
- **Bookings**: Student seat reservations
- **Trips**: Active bus journeys from start to end

### Database Concepts
- **Students Table**: User accounts for students
- **Drivers Table**: User accounts for drivers
- **Buses Table**: Fleet information
- **Routes Table**: Route definitions
- **Route Stops Table**: Checkpoint details
- **Live Locations Table**: Real-time GPS data
- **Bookings Table**: Reservation records

---

**Last Updated**: April 28, 2026
**Version**: 1.0.0
**System**: SRM Drives Bus Tracking System
