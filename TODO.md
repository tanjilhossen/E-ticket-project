# Bus Seat Management System - Implementation Plan

## ✅ Completed Tasks

### Phase 1: Database & Backend
- [x] 1.1 Create database table for seats (database-setup.sql)
- [x] 1.2 Create seat API routes (routes/seats.js)
- [x] 1.3 Register seat routes in server.js
- [x] 1.4 Update booking API to check seat availability

### Phase 2: Frontend - Search Page
- [x] 2.1 Add "View Seats" button to search results
- [x] 2.2 Create seat layout modal in search.html
- [x] 2.3 Add CSS for bus seat layout (2+2 format)

### Phase 3: Frontend - Booking Page
- [x] 3.1 Replace manual seat input with dropdown
- [x] 3.2 Load available seats based on route
- [x] 3.3 Auto-remove booked seats from dropdown

### Phase 4: Admin Dashboard
- [x] 4.1 Add seat management to admin dashboard
- [x] 4.2 Add reset seats functionality

## 📋 Features Implemented

### 1. Seat Availability Button
- ✅ "View Seats" button in search results
- ✅ Bus-style seat layout (2+2 format):
  
```
  Row 1:  A1  B1  |  C1  D1
  Row 2:  A2  B2  |  C2  D2
  ...
  Row 10: A10 B10 | C10 D10
  
```
- ✅ Green = Available, Red = Booked, Blue = Selected

### 2. Seat Booking Dropdown
- ✅ Dropdown list showing only available seats
- ✅ Booked seats automatically removed from dropdown
- ✅ Pre-selected seat from search page

### 3. System Behavior
- ✅ Multiple buses/routes support
- ✅ Per-route seat status
- ✅ Automatic seat booking and status update

### 4. UI Requirements
- ✅ Clean and modern design
- ✅ Bus-like seat structure (2+2 format)
- ✅ Color indication (Green/Red/Blue)
- ✅ Responsive layout

## 🚀 To Run the Application

1. Create the database table:
```
sql
CREATE TABLE IF NOT EXISTS seats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    route_id INT NOT NULL,
    seat_number VARCHAR(10) NOT NULL,
    status ENUM('available', 'booked') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_seat (route_id, seat_number)
);
```

2. Start the server:
```
bash
node server.js
```

3. Open http://localhost:3000
