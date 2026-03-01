-- Database Setup for E-Ticketing BD
-- Run this SQL to create the seats table

-- Create seats table
CREATE TABLE IF NOT EXISTS seats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    route_id INT NOT NULL,
    seat_number VARCHAR(10) NOT NULL,
    status ENUM('available', 'booked') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_seat (route_id, seat_number)
);

-- Sample: Insert seats for existing routes (run this after routes are created)
-- This will be handled automatically by the API when needed
