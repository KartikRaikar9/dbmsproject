-- Reset Database Script
-- This will drop all tables and recreate them
-- WARNING: This will delete all existing data!

USE showroom_db;

-- Drop all tables in reverse order of dependencies
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS Reminder;
DROP TABLE IF EXISTS Coupons;
DROP TABLE IF EXISTS Referral;
DROP TABLE IF EXISTS Rental_Service;
DROP TABLE IF EXISTS Service_Booking;
DROP TABLE IF EXISTS Owned_Vehicles;
DROP TABLE IF EXISTS Vehicle;
DROP TABLE IF EXISTS Service_Center;
DROP TABLE IF EXISTS Showroom;
DROP TABLE IF EXISTS User_Details;

SET FOREIGN_KEY_CHECKS = 1;

-- Now run the schema.sql to recreate tables
-- Or continue with table creation below...


