# E-Ticketing BD - Bus Seat Management System

## 📋 Portable Version - Copy to Pendrive & Run Anywhere!

### Requirements (One-time setup on new PC):
1. **Node.js**: https://nodejs.org (Download LTS)
2. **MySQL** (for database): Use XAMPP or https://mysql.com

---

## 🚀 How to Run on Any PC:

### Step 1: Install Node.js (if not installed)
- Download from: https://nodejs.org
- Click Next/Next to install

### Step 2: Setup MySQL Database
1. Open phpMyAdmin (http://localhost/phpmyadmin) or MySQL
2. Create new database named: `eticket`
3. Click on `eticket` database
4. Click "Import" and select `database-setup.sql` file from project folder
5. Click Go

**OR create manually:**
```
sql
CREATE DATABASE eticket;
USE eticket;

CREATE TABLE routes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    bus_name VARCHAR(100),
    from_city VARCHAR(50),
    to_city VARCHAR(50),
    departure_time VARCHAR(20),
    price DECIMAL(10,2)
);

CREATE TABLE seats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    route_id INT,
    seat_number VARCHAR(10),
    status VARCHAR(20) DEFAULT 'available'
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    password VARCHAR(255)
);

CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    route_id INT,
    passenger_name VARCHAR(100),
    seat_no VARCHAR(10),
    payment_method VARCHAR(50),
    transaction_id VARCHAR(100),
    payment_status VARCHAR(20) DEFAULT 'Pending'
);

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100),
    password VARCHAR(255)
);

INSERT INTO admins (email, password) VALUES ('admin@eticket.com', 'admin123');

-- Add sample routes
INSERT INTO routes (bus_name, from_city, to_city, departure_time, price) VALUES 
('Green Line', 'Dhaka', 'Chittagong', '08:00', 800),
('Green Line', 'Dhaka', 'Sylhet', '09:00', 600),
('Hanif Enterprise', 'Dhaka', 'Cox\'s Bazar', '10:00', 1200),
('Shyamoli Paribahan', 'Dhaka', 'Rajshahi', '07:00', 550),
('Royal Coach', 'Dhaka', 'Khulna', '11:00', 700);
```

### Step 3: Update Database Config (if needed)
File: `config/db.js`
```
javascript
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",        // Your MySQL username
    password: "",        // Your MySQL password
    database: "eticket"
});
```

### Step 4: Run the Project
1. Copy project folder to pendrive
2. Connect pendrive to new PC
3. Open cmd/terminal in project folder
4. Run: `npm install` (first time only)
5. Run: `node server.js`
6. Open: http://localhost:3000

---

## 🔐 Login Details

### User Login:
- Register a new account or use existing

### Admin Login:
- URL: http://localhost:3000/pages/admin-login.html
- Email: admin@eticket.com
- Password: admin123

---

## ✨ Features
- 🔍 Search buses with seat availability
- 🚌 Visual bus seat layout (2+2 format)
- 🟢 Available / 🔴 Booked / 🔵 Selected seats
- 📱 Mobile responsive design
- 👨‍💼 Admin dashboard with route management
# E-TICKET_BD
# E-ticket-project
