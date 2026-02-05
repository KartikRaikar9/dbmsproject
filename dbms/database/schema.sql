-- Vehicle Showroom Management System Database Schema

-- Create Database
CREATE DATABASE IF NOT EXISTS showroom_db;
USE showroom_db;

-- User Details Table
CREATE TABLE User_Details (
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
CREATE TABLE Showroom (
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
CREATE TABLE Vehicle (
    VehicleID INT PRIMARY KEY AUTO_INCREMENT,
    Type VARCHAR(50) NOT NULL, -- Bike, Car, Scooter, etc.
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
    FOREIGN KEY (ShowroomID) REFERENCES Showroom(ShowroomID) ON DELETE SET NULL,
    Created_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Service Center Table
CREATE TABLE Service_Center (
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
CREATE TABLE Service_Booking (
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
CREATE TABLE Rental_Service (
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
CREATE TABLE Referral (
    ReferralID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL, -- Referrer
    ReferredUserID INT NOT NULL, -- Referee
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
CREATE TABLE Reminder (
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

-- Owned Vehicles Table (to track vehicles owned by users)
CREATE TABLE Owned_Vehicles (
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

-- Coupons Table (for referral rewards)
CREATE TABLE Coupons (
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
CREATE INDEX idx_user_contact ON User_Details(Contact);
CREATE INDEX idx_user_email ON User_Details(Email);
CREATE INDEX idx_vehicle_showroom ON Vehicle(ShowroomID);
CREATE INDEX idx_vehicle_availability ON Vehicle(Availability);
CREATE INDEX idx_service_booking_user ON Service_Booking(UserID);
CREATE INDEX idx_service_booking_date ON Service_Booking(Service_Date);
CREATE INDEX idx_rental_user ON Rental_Service(UserID);
CREATE INDEX idx_reminder_user ON Reminder(UserID);
CREATE INDEX idx_reminder_status ON Reminder(Status);
CREATE INDEX idx_referral_user ON Referral(UserID);



insert into User_Details (Name, DOB, Contact, Email, Password_Hash) values
('John Doe', '1990-01-15', '9876543210', '123@gmail.com','kartik@040305'
);

