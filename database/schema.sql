-- School Directory Database Schema
-- Create database
CREATE DATABASE IF NOT EXISTS schooldb;
USE schooldb;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(20),
  image TEXT,
  email_id TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Add indexes for better query performance
CREATE INDEX idx_city ON schools(city(255));
CREATE INDEX idx_state ON schools(state(255));

-- Sample data (optional)
-- INSERT INTO schools (name, address, city, state, contact, email_id) VALUES
-- ('Springfield High School', '123 Main Street', 'Springfield', 'Illinois', '5551234567', 'info@springfieldhigh.edu'),
-- ('Riverside Elementary', '456 River Road', 'Riverside', 'California', '5559876543', 'contact@riverside.edu');

