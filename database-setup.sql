-- Database setup script for CipherSQLStudio
-- Run this script in your PostgreSQL database to create the necessary tables

-- Create database (run this separately if needed)
-- CREATE DATABASE ciphersqlstudio;

-- Connect to the database
-- \c ciphersqlstudio;

-- Create employees table for assignments
CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    department VARCHAR(50) NOT NULL,
    manager INTEGER REFERENCES employees(id)
);

-- Insert sample data
INSERT INTO employees (name, salary, department, manager) VALUES
('John', 50000.00, 'IT', NULL),
('Jane', 60000.00, 'HR', 1),
('Bob', 55000.00, 'IT', 1),
('Alice', 65000.00, 'HR', 1),
('Charlie', 70000.00, 'IT', 1)
ON CONFLICT (id) DO NOTHING;

-- Create departments table (for future assignments)
CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    budget DECIMAL(12, 2)
);

-- Insert sample departments
INSERT INTO departments (name, budget) VALUES
('IT', 200000.00),
('HR', 150000.00),
('Finance', 180000.00)
ON CONFLICT (name) DO NOTHING;

-- Create products table (for future assignments)
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    price DECIMAL(8, 2) NOT NULL,
    category VARCHAR(50),
    stock_quantity INTEGER DEFAULT 0
);

-- Insert sample products
INSERT INTO products (name, price, category, stock_quantity) VALUES
('Laptop', 999.99, 'Electronics', 50),
('Mouse', 25.99, 'Electronics', 200),
('Keyboard', 75.99, 'Electronics', 100),
('Monitor', 299.99, 'Electronics', 30),
('Chair', 199.99, 'Furniture', 20)
ON CONFLICT (id) DO NOTHING;

-- Create orders table (for future assignments)
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    order_date DATE DEFAULT CURRENT_DATE,
    total_amount DECIMAL(10, 2) NOT NULL
);

-- Insert sample orders
INSERT INTO orders (customer_name, product_id, quantity, total_amount) VALUES
('Alice Johnson', 1, 1, 999.99),
('Bob Smith', 2, 2, 51.98),
('Charlie Brown', 3, 1, 75.99),
('Diana Prince', 4, 1, 299.99)
ON CONFLICT (id) DO NOTHING;

-- Grant permissions for the application user (adjust username as needed)
-- GRANT SELECT ON ALL TABLES IN SCHEMA public TO ciphersql_user;
-- GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO ciphersql_user;