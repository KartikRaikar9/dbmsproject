-- Vehicle Showroom Management System Database Schema
-- This version uses IF NOT EXISTS to avoid errors if tables already exist

-- Create Database
CREATE DATABASE IF NOT EXISTS showroom_db;
USE showroom_db;

-- User Details Table
CREATE TABLE IF NOT EXISTS User_Details (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    DOB DATE NOT NULL,
    Contact VARCHAR(15) UNIQUE NOT NULL,
    Email VARCHAR(100) UNIQUE,
    Aadhar_License VARCHAR(20),
    Photo_Path VARCHAR(255),
    No_of_Vehicles INT DEFAULT 0,
    Google_ID VARCHAR(255) UNIQUE,
    Password_Hash VARCHAR(255),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Updated_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Showroom Table
CREATE TABLE IF NOT EXISTS Showroom (
    ShowroomID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Address TEXT NOT NULL,
    Contact VARCHAR(15) NOT NULL,
    Status ENUM('Open', 'Closed') DEFAULT 'Open',
    Opening_Time TIME,
    Closing_Time TIME,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vehicle Table
CREATE TABLE IF NOT EXISTS Vehicle (
    VehicleID INT PRIMARY KEY AUTO_INCREMENT,
    Type VARCHAR(50) NOT NULL,
    Brand VARCHAR(50) NOT NULL,
    Model VARCHAR(100) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    Availability ENUM('Available', 'Sold', 'Rented', 'Unavailable') DEFAULT 'Available',
    ShowroomID INT,
    Year INT,
    Color VARCHAR(30),
    Mileage VARCHAR(20),
    Description TEXT,
    Image_Path VARCHAR(255),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ShowroomID) REFERENCES Showroom(ShowroomID) ON DELETE SET NULL
);

-- Service Center Table
CREATE TABLE IF NOT EXISTS Service_Center (
    CenterID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Location VARCHAR(200) NOT NULL,
    Contact VARCHAR(15) NOT NULL,
    Status ENUM('Open', 'Closed') DEFAULT 'Open',
    Opening_Time TIME,
    Closing_Time TIME,
    Available_Slots INT DEFAULT 10,
    Total_Slots INT DEFAULT 20,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Service Booking Table
CREATE TABLE IF NOT EXISTS Service_Booking (
    BookingID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL,
    VehicleNo VARCHAR(20) NOT NULL,
    CenterID INT NOT NULL,
    Booking_Date DATE NOT NULL,
    Service_Date DATE NOT NULL,
    Status ENUM('Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled') DEFAULT 'Pending',
    Service_Type VARCHAR(100),
    Description TEXT,
    Estimated_Cost DECIMAL(10, 2),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES User_Details(UserID) ON DELETE CASCADE,
    FOREIGN KEY (CenterID) REFERENCES Service_Center(CenterID) ON DELETE CASCADE
);

-- Rental Service Table
CREATE TABLE IF NOT EXISTS Rental_Service (
    RentalID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL,
    VehicleID INT NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    Members INT DEFAULT 1,
    Est_KM INT,
    Price DECIMAL(10, 2) NOT NULL,
    Status ENUM('Active', 'Completed', 'Cancelled') DEFAULT 'Active',
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES User_Details(UserID) ON DELETE CASCADE,
    FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID) ON DELETE CASCADE
);

-- Referral Table
CREATE TABLE IF NOT EXISTS Referral (
    ReferralID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL,
    ReferredUserID INT NOT NULL,
    CouponCode VARCHAR(20) UNIQUE NOT NULL,
    RewardStatus ENUM('Pending', 'Redeemed', 'Expired') DEFAULT 'Pending',
    Discount_Percent INT DEFAULT 10,
    Reward_Type VARCHAR(50),
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Expires_At DATE,
    FOREIGN KEY (UserID) REFERENCES User_Details(UserID) ON DELETE CASCADE,
    FOREIGN KEY (ReferredUserID) REFERENCES User_Details(UserID) ON DELETE CASCADE
);

-- Reminder Table
CREATE TABLE IF NOT EXISTS Reminder (
    ReminderID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL,
    VehicleID INT,
    VehicleNo VARCHAR(20),
    ServiceDate DATE NOT NULL,
    ReminderDate DATE NOT NULL,
    Status ENUM('Active', 'Sent', 'Completed', 'Expired') DEFAULT 'Active',
    Message TEXT,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES User_Details(UserID) ON DELETE CASCADE,
    FOREIGN KEY (VehicleID) REFERENCES Vehicle(VehicleID) ON DELETE SET NULL
);

-- Owned Vehicles Table
CREATE TABLE IF NOT EXISTS Owned_Vehicles (
    OwnershipID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL,
    VehicleNo VARCHAR(20) NOT NULL,
    VehicleType VARCHAR(50),
    Brand VARCHAR(50),
    Model VARCHAR(100),
    PurchaseDate DATE,
    LastServiceDate DATE,
    NextServiceDate DATE,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES User_Details(UserID) ON DELETE CASCADE
);

-- Coupons Table
CREATE TABLE IF NOT EXISTS Coupons (
    CouponID INT PRIMARY KEY AUTO_INCREMENT,
    CouponCode VARCHAR(20) UNIQUE NOT NULL,
    UserID INT,
    Discount_Percent INT DEFAULT 10,
    Discount_Amount DECIMAL(10, 2),
    Min_Purchase DECIMAL(10, 2),
    Max_Discount DECIMAL(10, 2),
    Status ENUM('Active', 'Used', 'Expired') DEFAULT 'Active',
    Expires_At DATE,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES User_Details(UserID) ON DELETE SET NULL
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_contact ON User_Details(Contact);
CREATE INDEX IF NOT EXISTS idx_user_email ON User_Details(Email);
CREATE INDEX IF NOT EXISTS idx_vehicle_showroom ON Vehicle(ShowroomID);
CREATE INDEX IF NOT EXISTS idx_vehicle_availability ON Vehicle(Availability);
CREATE INDEX IF NOT EXISTS idx_service_booking_user ON Service_Booking(UserID);
CREATE INDEX IF NOT EXISTS idx_service_booking_date ON Service_Booking(Service_Date);
CREATE INDEX IF NOT EXISTS idx_rental_user ON Rental_Service(UserID);
CREATE INDEX IF NOT EXISTS idx_reminder_user ON Reminder(UserID);
CREATE INDEX IF NOT EXISTS idx_reminder_status ON Reminder(Status);
CREATE INDEX IF NOT EXISTS idx_referral_user ON Referral(UserID);

