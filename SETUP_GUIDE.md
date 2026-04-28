# 🚀 SRM Drives - Bus Booking System

## ✅ Project is Running!

Your bus booking application is now live and running successfully!

### 🌐 Access URLs

- **Frontend (Web App)**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Health Check**: http://localhost:3000/health

---

## 👥 User Roles & Test Credentials

### 🔑 Admin Login (Pre-configured)
- **Email**: `admin@srm.edu.in`
- **Password**: `admin123`
- **Role**: Admin

**Admin Features:**
- View dashboard with statistics
- Manage buses (create, update, delete)
- Manage routes and stops
- Manage drivers
- View analytics and reports
- Assign drivers to buses

### 👨‍🎓 Student Registration
Students need to register first:
1. Go to http://localhost:5173
2. Click "Register" or "Sign Up"
3. Fill in the registration form:
   - Name
   - Email
   - Registration Number (e.g., RA2111003010001)
   - Phone Number
   - Department (optional)
   - Year (optional)
   - Password

**Student Features:**
- Search buses by source and destination
- View bus routes and schedules
- Track live bus location on map
- Book bus tickets
- View booking history
- Submit feedback for buses

### 🚗 Driver Registration
Drivers need to register:
1. Go to http://localhost:5173
2. Select "Driver" role during registration
3. Fill in:
   - Name
   - Email
   - Phone Number
   - License Number
   - Password

**Driver Features:**
- View assigned bus details
- Start and end trips
- Update live location
- View route and stops
- Track trip progress

---

## 🎯 How to Use the System

### For Admins:
1. Login with admin credentials
2. **Create Routes First**:
   - Go to "Manage Routes"
   - Add route with start/end locations
   - Add stops with coordinates
3. **Add Buses**:
   - Go to "Manage Buses"
   - Create buses with number, name, capacity
   - Assign routes to buses
4. **Add/Assign Drivers**:
   - Go to "Manage Drivers"
   - View registered drivers
   - Assign drivers to buses

### For Students:
1. Register and login
2. **Search Buses**:
   - Enter source and destination
   - View available buses
3. **Book Tickets**:
   - Select a bus
   - Choose from/to stops
   - Confirm booking
4. **Track Buses**:
   - View live location on map
   - See estimated arrival times

### For Drivers:
1. Register and login
2. **Start Trip**:
   - View assigned bus
   - Start trip when ready
3. **Update Location**:
   - Location updates automatically
   - Mark stops as completed
4. **End Trip**:
   - Complete the journey

---

## 🗄️ Database Information

- **Database**: MySQL 8.0
- **Database Name**: `srm_drives`
- **Host**: localhost:3306
- **Username**: root
- **Password**: rootpassword

### Database Tables:
- `students` - Student user accounts
- `drivers` - Driver user accounts
- `admins` - Admin user accounts
- `routes` - Bus routes
- `route_stops` - Stops along routes
- `buses` - Bus information
- `live_locations` - Real-time bus tracking
- `bookings` - Student bookings
- `notifications` - User notifications
- `feedback` - Bus feedback/ratings

---

## 🛠️ Development Commands

### Start Services:
```bash
# Start backend (already running)
npm run dev:backend

# Start frontend (already running)
npm run dev:frontend
```

### Database Commands:
```bash
# Push schema changes
npm run db:push

# Generate migrations
npm run db:generate

# Run migrations
npm run db:migrate

# Open Drizzle Studio (Database GUI)
cd backend && npm run db:studio
```

### Build for Production:
```bash
# Build frontend
npm run build:frontend

# Build backend
npm run build:backend
```

---

## 📱 Key Features

### Real-time Tracking
- Live bus location updates
- Interactive map with Leaflet
- Route visualization
- Stop-by-stop progress

### Smart Search
- Search by source and destination
- Filter by route
- View bus capacity and availability

### Booking Management
- Easy ticket booking
- Booking history
- Booking status tracking
- Cancellation support

### Admin Dashboard
- Statistics and analytics
- User management
- Bus fleet management
- Route planning

### Driver Dashboard
- Trip management
- Location updates
- Route guidance
- Stop tracking

---

## 🔧 Tech Stack

### Frontend:
- **Framework**: Next.js 15 with React 18
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Routing**: React Router DOM
- **Maps**: Leaflet + React Leaflet
- **Animations**: Framer Motion

### Backend:
- **Runtime**: Bun
- **Framework**: Hono
- **Database**: MySQL 8
- **ORM**: Drizzle ORM
- **Authentication**: JWT (Access + Refresh tokens)
- **Validation**: Zod
- **Password Hashing**: bcryptjs

---

## 📚 API Documentation

Full API documentation is available at: `docs/API_REFERENCE.md`

### Main API Endpoints:

**Auth:**
- `POST /api/auth/register/student` - Register student
- `POST /api/auth/register/driver` - Register driver
- `POST /api/auth/login` - Login (all roles)
- `POST /api/auth/refresh` - Refresh token

**Buses:**
- `GET /api/buses` - List all buses
- `GET /api/buses/:id` - Get bus details
- `GET /api/buses/search` - Search buses

**Routes:**
- `GET /api/routes` - List all routes
- `GET /api/routes/:id` - Get route details

**Student:**
- `GET /api/student/bookings` - My bookings
- `POST /api/student/bookings` - Create booking
- `POST /api/student/feedback` - Submit feedback

**Driver:**
- `GET /api/driver/bus` - Get assigned bus
- `POST /api/driver/trip/start` - Start trip
- `POST /api/driver/trip/end` - End trip
- `PUT /api/driver/location` - Update location

**Admin:**
- `GET /api/admin/stats` - Dashboard statistics
- `POST /api/admin/buses` - Create bus
- `PUT /api/admin/buses/:id` - Update bus
- `DELETE /api/admin/buses/:id` - Delete bus
- `POST /api/admin/routes` - Create route
- `GET /api/admin/drivers` - List drivers

---

## 🐛 Troubleshooting

### Backend not starting?
- Check if MySQL is running: `docker ps`
- Verify database credentials in `.env`
- Check port 3000 is not in use

### Frontend not loading?
- Clear browser cache
- Check console for errors
- Verify backend is running

### Database connection issues?
- Ensure MySQL container is running
- Check DATABASE_URL in `.env` files
- Verify database `srm_drives` exists

### Can't login as admin?
- Use: `admin@srm.edu.in` / `admin123`
- Check NODE_ENV is set to `development`
- Verify backend logs for errors

---

## 📝 Environment Variables

Located in `.env` and `backend/.env`:

```env
# Database
DATABASE_URL=mysql://root:rootpassword@localhost:3306/srm_drives

# JWT Secrets (change in production!)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Server
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## 🎉 Next Steps

1. **Login as Admin**: http://localhost:5173
   - Email: `admin@srm.edu.in`
   - Password: `admin123`

2. **Create Your First Route**:
   - Add route details
   - Add stops with coordinates

3. **Add Buses**:
   - Create buses
   - Assign to routes

4. **Register as Student**:
   - Test the student flow
   - Search and book buses

5. **Register as Driver**:
   - Test driver features
   - Start trips and update location

---

## 📞 Support

For issues or questions:
- Check `docs/API_REFERENCE.md` for API details
- Review backend logs in terminal
- Check browser console for frontend errors
- Verify database schema with: `cd backend && npm run db:studio`

---

**Happy Coding! 🚌💨**
