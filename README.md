# SRM Drives - Bus Booking & Tracking System

A comprehensive bus booking and real-time tracking system built for SRM University students. This DBMS project uses MySQL as the database backend with a modern tech stack.

## 🚀 Features

### For Students
- **Search & Book Buses**: Find buses by route, view schedules, and book seats
- **Live Tracking**: Real-time bus location tracking on interactive maps
- **Waiting Notifications**: Mark yourself as waiting at stops and get proximity alerts
- **Booking Management**: View and manage your bookings
- **Feedback System**: Rate and review bus services

### For Drivers
- **Trip Management**: Start/stop trips, update locations
- **Passenger Alerts**: See waiting students with proximity indicators
- **Route Navigation**: View assigned routes and stops

### For Admins
- **Fleet Management**: Add, edit, and remove buses
- **Route Management**: Create and manage routes with multiple stops
- **Driver Management**: Assign drivers to buses
- **Analytics Dashboard**: View system statistics and usage metrics

## 🛠️ Tech Stack

### Backend
- **Runtime**: Bun (Fast JavaScript runtime)
- **Framework**: Hono (Lightweight web framework)
- **Database**: MySQL 8.0
- **ORM**: Drizzle ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

### Frontend
- **Framework**: React with Next.js
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Glassmorphism design
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Maps**: Leaflet with React-Leaflet
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui

### Database
- **DBMS**: MySQL 8.0
- **Container**: Docker
- **Schema Management**: Drizzle Kit

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **Bun** (v1.0 or higher) - [Install Bun](https://bun.sh)
- **Docker Desktop** - [Install Docker](https://www.docker.com/products/docker-desktop)
- **Git**

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd srm-drives
```

### 2. Start MySQL Database
```bash
# Start Docker Desktop first, then run:
docker-compose up -d

# Verify MySQL is running:
docker ps
```

### 3. Backend Setup
```bash
cd backend

# Install dependencies
bun install

# Generate database schema
bun run db:push

# Seed the database with initial data
bun run db:seed

# Start the backend server
bun run dev
```

The backend will start on `http://localhost:3000`

### 4. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🗄️ Database Schema

### Tables
1. **students** - Student user accounts
2. **drivers** - Driver user accounts
3. **admins** - Admin user accounts
4. **routes** - Bus routes with start/end locations
5. **route_stops** - Individual stops on routes with coordinates
6. **buses** - Bus fleet information
7. **live_locations** - Real-time bus location data
8. **bookings** - Student bus bookings
9. **notifications** - User notifications
10. **feedback** - Student feedback and ratings

### ER Diagram Relationships
- Students → Bookings (One-to-Many)
- Students → Feedback (One-to-Many)
- Drivers → Buses (One-to-One)
- Routes → Route Stops (One-to-Many)
- Routes → Buses (One-to-Many)
- Buses → Live Locations (One-to-Many)
- Buses → Bookings (One-to-Many)

## 🔐 Test Credentials

After running the seed script, use these credentials:

### Admin
- **Email**: admin@srm.edu.in
- **Password**: admin123

### Student
- **Email**: student@srm.edu.in
- **Password**: student123

### Driver
- **Email**: driver@srm.edu.in
- **Password**: driver123

## 🎯 Quick Start Demo

1. **Start the servers** (backend on :3000, frontend on :5173)
2. **Login as Student** using quick login button
3. **Click "Start Demo Trip"** on the dashboard
4. **Click "Track Live"** to see real-time bus movement
5. **Mark yourself as waiting** to test proximity alerts

## 📁 Project Structure

```
srm-drives/
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   ├── index.ts          # Database connection
│   │   │   ├── schema.ts         # Database schema
│   │   │   └── seed.ts           # Seed data script
│   │   ├── middleware/
│   │   │   ├── auth.ts           # JWT authentication
│   │   │   └── rateLimiter.ts    # Rate limiting
│   │   ├── routes/
│   │   │   ├── auth.routes.ts    # Authentication endpoints
│   │   │   ├── bus.routes.ts     # Bus management
│   │   │   ├── student.routes.ts # Student features
│   │   │   ├── driver.routes.ts  # Driver features
│   │   │   ├── admin.routes.ts   # Admin features
│   │   │   ├── simulation.routes.ts # Live tracking
│   │   │   └── demo.routes.ts    # Demo features
│   │   ├── services/             # Business logic
│   │   ├── utils/                # Helper functions
│   │   └── index.ts              # Main entry point
│   ├── drizzle.config.ts         # Drizzle ORM config
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── pages/                # Page components
│   │   ├── hooks/                # Custom React hooks
│   │   ├── services/             # API services
│   │   ├── store/                # State management
│   │   ├── lib/                  # Utilities
│   │   └── types/                # TypeScript types
│   ├── public/                   # Static assets
│   └── package.json
├── docker-compose.yml            # Docker configuration
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Buses
- `GET /api/buses` - Get all buses
- `GET /api/buses/search?from=X&to=Y` - Search buses
- `GET /api/buses/:id` - Get bus details
- `GET /api/buses/:id/live` - Get live location

### Students
- `GET /api/student/bookings` - Get student bookings
- `POST /api/student/book` - Create booking
- `DELETE /api/student/bookings/:id` - Cancel booking

### Drivers
- `GET /api/driver/bus` - Get assigned bus
- `POST /api/driver/start-trip` - Start trip
- `POST /api/driver/update-location` - Update location
- `POST /api/driver/end-trip` - End trip

### Admin
- `GET /api/admin/stats` - Get system statistics
- `POST /api/admin/buses` - Create bus
- `PUT /api/admin/buses/:id` - Update bus
- `DELETE /api/admin/buses/:id` - Delete bus
- `POST /api/admin/routes` - Create route
- `POST /api/admin/drivers` - Create driver

### Simulation
- `POST /api/simulation/student/waiting` - Mark as waiting
- `GET /api/simulation/driver/waiting-students/:busId` - Get waiting students
- `GET /api/simulation/proximity/:busId/:studentId` - Check proximity

### Demo
- `POST /api/demo/start-demo-trip` - Start demo trip with auto-movement

## 🎨 UI Theme

The application uses a **Black & White Glassmorphism** design:
- Semi-transparent backgrounds with backdrop blur
- White borders with low opacity
- Smooth animations and transitions
- Clean, modern aesthetic
- Fully responsive design

## 🧪 Testing the System

### Test Bus Tracking
1. Login as student
2. Start demo trip
3. Open live tracking page
4. Watch bus move automatically every 8 seconds

### Test Waiting Feature
1. Login as student
2. Go to live tracking
3. Click "I'm Waiting at [Stop]"
4. Login as driver (different browser/incognito)
5. See waiting student in driver's trip control

### Test Admin Features
1. Login as admin
2. View analytics dashboard
3. Add new bus/route/driver
4. View all system data

## 🐛 Troubleshooting

### MySQL Connection Issues
```bash
# Check if MySQL container is running
docker ps

# Restart MySQL container
docker-compose restart

# View MySQL logs
docker logs srm-drives-db
```

### Backend Issues
```bash
# Check backend logs
cd backend
bun run dev

# Reset database
bun run db:push
bun run db:seed
```

### Frontend Issues
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

## 📊 Database Management

### View Database in Browser
```bash
cd backend
bun run db:studio
```
Opens Drizzle Studio on `http://localhost:4983`

### Direct MySQL Access
```bash
docker exec -it srm-drives-db mysql -uroot -prootpassword srm_drives
```

### Backup Database
```bash
docker exec srm-drives-db mysqldump -uroot -prootpassword srm_drives > backup.sql
```

### Restore Database
```bash
docker exec -i srm-drives-db mysql -uroot -prootpassword srm_drives < backup.sql
```

## 🚀 Production Deployment

### Environment Variables
Create `.env.production` files with:
- Secure JWT secrets
- Production database URL
- CORS allowed origins
- API rate limits

### Build Commands
```bash
# Backend
cd backend
bun run build
bun run start

# Frontend
cd frontend
npm run build
npm run start
```

## 📝 License

This project is created for educational purposes as part of a DBMS course project.

## 👥 Contributors

- [Your Name] - Full Stack Development
- [Team Member 2] - Database Design
- [Team Member 3] - Frontend Development

## 🙏 Acknowledgments

- SRM University for project requirements
- Open source community for amazing tools
- shadcn/ui for beautiful components

---

**Note**: This is a DBMS course project demonstrating MySQL database design, implementation, and integration with a modern web application.
