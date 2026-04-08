-- =============================================
-- Hisab Kitab — Database Setup (v2 - Multi-User)
-- =============================================

-- Create the database (run once)
CREATE DATABASE IF NOT EXISTS hisabkitab;
USE hisabkitab;

-- Drop existing tables to ensure a clean structure update
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS users;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(100) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions table (Linked to User)
CREATE TABLE IF NOT EXISTS transactions (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT NOT NULL,
    amount      DOUBLE       NOT NULL,
    type        VARCHAR(10)  NOT NULL CHECK (type IN ('income', 'expense')),
    description TEXT,
    date        DATE         NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
