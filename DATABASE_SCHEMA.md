# SRM Drives - Database Schema Documentation

## Database: `srm_drives`
**DBMS**: MySQL 8.0

---

## Tables Overview

| Table Name | Description | Records |
|------------|-------------|---------|
| students | Student user accounts and profiles | Variable |
| drivers | Driver user accounts and information | Variable |
| admins | Administrator accounts | Variable |
| routes | Bus routes with start/end locations | Variable |
| route_stops | Individual stops on each route | Variable |
| buses | Bus fleet information | Variable |
| live_locations | Real-time GPS coordinates of buses | Variable |
| bookings | Student bus seat bookings | Variable |
| notifications | System notifications for users | Variable |
| feedback | Student feedback and ratings | Variable |

---

## Detailed Table Structures

### 1. students
Stores student user information and authentication details.

```sql
CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    registration_number VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    department VARCHAR(100),
    year INT,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
);
```

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE on `registration_number`
- UNIQUE on `email`

**Sample Data:**
```sql
INSERT INTO students VALUES 
(999, 'Test Student', 'RA2111003010999', 'student@srm.edu.in', 
 '$2a$10$...', 'Computer Science', 3, '9876543210', NOW(), NOW());
```

---

### 2. drivers
Stores driver information and credentials.

```sql
CREATE TABLE drivers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
);
```

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE on `license_number`
- UNIQUE on `email`

**Sample Data:**
```sql
INSERT INTO drivers VALUES 
(888, 'Test Driver', '9876543211', 'DL-TEST-888', 'driver@srm.edu.in',
 '$2a$10$...', TRUE, NOW(), NOW());
```

---

### 3. admins
Stores administrator accounts.

```sql
CREATE TABLE admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'admin' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE on `email`

**Sample Data:**
```sql
INSERT INTO admins VALUES 
(0, 'Admin User', 'admin@srm.edu.in', '$2a$10$...', 'admin', NOW());
```

---

### 4. routes
Stores bus route information.

```sql
CREATE TABLE routes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    route_name VARCHAR(255) NOT NULL,
    start_location VARCHAR(255) NOT NULL,
    end_location VARCHAR(255) NOT NULL,
    distance_km DECIMAL(10, 2),
    duration_min INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
);
```

**Indexes:**
- PRIMARY KEY on `id`

**Sample Data:**
```sql
INSERT INTO routes VALUES 
(1, 'Demo Campus Route', 'Main Gate', 'Library', 5.50, 20, NOW(), NOW());
```

---

### 5. route_stops
Stores individual stops for each route with GPS coordinates.

```sql
CREATE TABLE route_stops (
    id INT PRIMARY KEY AUTO_INCREMENT,
    route_id INT NOT NULL,
    stop_name VARCHAR(255) NOT NULL,
    stop_order INT NOT NULL,
    lat DECIMAL(10, 7) NOT NULL,
    lng DECIMAL(10, 7) NOT NULL,
    eta_minutes INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE
);
```

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `route_id` → `routes(id)`

**Sample Data:**
```sql
INSERT INTO route_stops VALUES 
(1, 1, 'Main Gate', 1, 12.8230000, 80.0440000, 0, NOW()),
(2, 1, 'Academic Block 1', 2, 12.8235000, 80.0445000, 5, NOW()),
(3, 1, 'Hostel Block A', 3, 12.8240000, 80.0450000, 10, NOW()),
(4, 1, 'Food Court', 4, 12.8245000, 80.0455000, 15, NOW()),
(5, 1, 'Library', 5, 12.8250000, 80.0460000, 20, NOW());
```

---

### 6. buses
Stores bus fleet information.

```sql
CREATE TABLE buses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bus_number VARCHAR(50) NOT NULL UNIQUE,
    bus_name VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    route_id INT,
    driver_id INT,
    status VARCHAR(20) DEFAULT 'active' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE SET NULL,
    FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
);
```

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE on `bus_number`
- FOREIGN KEY on `route_id` → `routes(id)`
- FOREIGN KEY on `driver_id` → `drivers(id)`

**Status Values:**
- `active` - Bus is operational
- `on_trip` - Bus is currently on a trip
- `inactive` - Bus is not operational
- `maintenance` - Bus is under maintenance

**Sample Data:**
```sql
INSERT INTO buses VALUES 
(1, 'DEMO-001', 'Campus Express', 40, 1, 888, 'active', NOW(), NOW());
```

---

### 7. live_locations
Stores real-time GPS location data for buses.

```sql
CREATE TABLE live_locations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bus_id INT NOT NULL,
    lat DECIMAL(10, 7) NOT NULL,
    lng DECIMAL(10, 7) NOT NULL,
    speed DECIMAL(5, 1) DEFAULT 0,
    current_stop VARCHAR(255),
    next_stop VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE
);
```

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `bus_id` → `buses(id)`

**Sample Data:**
```sql
INSERT INTO live_locations VALUES 
(1, 1, 12.8230000, 80.0440000, 0.0, 'Main Gate', 'Academic Block 1', NOW());
```

---

### 8. bookings
Stores student bus seat bookings.

```sql
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    bus_id INT NOT NULL,
    from_stop VARCHAR(255) NOT NULL,
    to_stop VARCHAR(255) NOT NULL,
    travel_date DATETIME NOT NULL,
    status VARCHAR(20) DEFAULT 'confirmed' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE
);
```

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `student_id` → `students(id)`
- FOREIGN KEY on `bus_id` → `buses(id)`

**Status Values:**
- `confirmed` - Booking is confirmed
- `cancelled` - Booking was cancelled
- `completed` - Trip completed

**Sample Data:**
```sql
INSERT INTO bookings VALUES 
(1, 999, 1, 'Main Gate', 'Library', '2026-04-29 08:00:00', 'confirmed', NOW(), NOW());
```

---

### 9. notifications
Stores user notifications.

```sql
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    user_type VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(20) DEFAULT 'info' NOT NULL,
    is_read BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

**Indexes:**
- PRIMARY KEY on `id`

**User Types:**
- `student`
- `driver`
- `admin`

**Notification Types:**
- `info` - General information
- `warning` - Warning message
- `success` - Success message
- `error` - Error message

---

### 10. feedback
Stores student feedback and ratings.

```sql
CREATE TABLE feedback (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    bus_id INT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE,
    CHECK (rating >= 1 AND rating <= 5)
);
```

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `student_id` → `students(id)`
- FOREIGN KEY on `bus_id` → `buses(id)`

**Constraints:**
- `rating` must be between 1 and 5

---

## Entity Relationships

### One-to-Many Relationships

1. **students → bookings**
   - One student can have many bookings
   - `students.id` → `bookings.student_id`

2. **students → feedback**
   - One student can give feedback multiple times
   - `students.id` → `feedback.student_id`

3. **routes → route_stops**
   - One route has many stops
   - `routes.id` → `route_stops.route_id`

4. **routes → buses**
   - One route can have many buses
   - `routes.id` → `buses.route_id`

5. **buses → live_locations**
   - One bus has many location updates
   - `buses.id` → `live_locations.bus_id`

6. **buses → bookings**
   - One bus can have many bookings
   - `buses.id` → `bookings.bus_id`

7. **buses → feedback**
   - One bus can receive multiple feedback
   - `buses.id` → `feedback.bus_id`

### One-to-One Relationships

1. **drivers → buses**
   - One driver is assigned to one bus
   - `drivers.id` → `buses.driver_id`

---

## Common Queries

### Get all buses with their routes
```sql
SELECT 
    b.id, b.bus_number, b.bus_name, b.capacity, b.status,
    r.route_name, r.start_location, r.end_location, r.distance_km, r.duration_min
FROM buses b
LEFT JOIN routes r ON b.route_id = r.id;
```

### Get route with all stops
```sql
SELECT 
    r.route_name, r.start_location, r.end_location,
    rs.stop_name, rs.stop_order, rs.lat, rs.lng, rs.eta_minutes
FROM routes r
JOIN route_stops rs ON r.id = rs.route_id
WHERE r.id = 1
ORDER BY rs.stop_order;
```

### Get student bookings with bus details
```sql
SELECT 
    b.id, b.from_stop, b.to_stop, b.travel_date, b.status,
    bus.bus_number, bus.bus_name,
    r.route_name
FROM bookings b
JOIN buses bus ON b.bus_id = bus.id
JOIN routes r ON bus.route_id = r.id
WHERE b.student_id = 999
ORDER BY b.travel_date DESC;
```

### Get live location of a bus
```sql
SELECT 
    b.bus_number, b.bus_name,
    ll.lat, ll.lng, ll.speed, ll.current_stop, ll.next_stop, ll.updated_at
FROM buses b
JOIN live_locations ll ON b.id = ll.bus_id
WHERE b.id = 1;
```

### Search buses by route
```sql
SELECT DISTINCT
    b.id, b.bus_number, b.bus_name, b.capacity, b.status,
    r.route_name, r.start_location, r.end_location
FROM buses b
JOIN routes r ON b.route_id = r.id
WHERE r.start_location LIKE '%Main Gate%'
  AND r.end_location LIKE '%Library%'
  AND b.status = 'active';
```

### Get driver's assigned bus
```sql
SELECT 
    b.id, b.bus_number, b.bus_name, b.capacity, b.status,
    r.route_name, r.start_location, r.end_location
FROM buses b
LEFT JOIN routes r ON b.route_id = r.id
WHERE b.driver_id = 888;
```

### Get bus feedback with ratings
```sql
SELECT 
    f.rating, f.comment, f.created_at,
    s.name as student_name
FROM feedback f
JOIN students s ON f.student_id = s.id
WHERE f.bus_id = 1
ORDER BY f.created_at DESC;
```

### Get system statistics
```sql
SELECT 
    (SELECT COUNT(*) FROM students) as total_students,
    (SELECT COUNT(*) FROM drivers) as total_drivers,
    (SELECT COUNT(*) FROM buses WHERE status = 'active') as active_buses,
    (SELECT COUNT(*) FROM routes) as total_routes,
    (SELECT COUNT(*) FROM bookings WHERE status = 'confirmed') as active_bookings;
```

---

## Indexes for Performance

### Recommended Indexes
```sql
-- For faster booking queries
CREATE INDEX idx_bookings_student ON bookings(student_id);
CREATE INDEX idx_bookings_bus ON bookings(bus_id);
CREATE INDEX idx_bookings_date ON bookings(travel_date);

-- For faster route searches
CREATE INDEX idx_routes_locations ON routes(start_location, end_location);

-- For faster stop lookups
CREATE INDEX idx_route_stops_route ON route_stops(route_id);
CREATE INDEX idx_route_stops_order ON route_stops(route_id, stop_order);

-- For faster live location queries
CREATE INDEX idx_live_locations_bus ON live_locations(bus_id);

-- For faster feedback queries
CREATE INDEX idx_feedback_bus ON feedback(bus_id);
CREATE INDEX idx_feedback_student ON feedback(student_id);
```

---

## Database Constraints

### Foreign Key Constraints
- All foreign keys use `ON DELETE CASCADE` or `ON DELETE SET NULL`
- Ensures referential integrity
- Prevents orphaned records

### Check Constraints
- `feedback.rating` must be between 1 and 5
- `buses.status` must be one of: active, on_trip, inactive, maintenance

### Unique Constraints
- `students.email` - Prevents duplicate student emails
- `students.registration_number` - Unique student IDs
- `drivers.email` - Prevents duplicate driver emails
- `drivers.license_number` - Unique license numbers
- `admins.email` - Prevents duplicate admin emails
- `buses.bus_number` - Unique bus identification

---

## Backup and Restore

### Backup Database
```bash
docker exec srm-drives-db mysqldump -uroot -prootpassword srm_drives > backup.sql
```

### Restore Database
```bash
docker exec -i srm-drives-db mysql -uroot -prootpassword srm_drives < backup.sql
```

### Backup Specific Table
```bash
docker exec srm-drives-db mysqldump -uroot -prootpassword srm_drives students > students_backup.sql
```

---

## Database Size and Performance

### Check Table Sizes
```sql
SELECT 
    table_name AS 'Table',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
FROM information_schema.TABLES
WHERE table_schema = 'srm_drives'
ORDER BY (data_length + index_length) DESC;
```

### Optimize Tables
```sql
OPTIMIZE TABLE students, drivers, buses, routes, bookings;
```

---

## Security Considerations

1. **Password Hashing**: All passwords stored using bcrypt with salt rounds
2. **SQL Injection Prevention**: Using parameterized queries via Drizzle ORM
3. **Access Control**: Role-based access through JWT authentication
4. **Data Validation**: Input validation at application layer
5. **Connection Security**: MySQL connection over localhost/Docker network

---

**Last Updated**: April 28, 2026
**Database Version**: MySQL 8.0
**Schema Version**: 1.0.0
