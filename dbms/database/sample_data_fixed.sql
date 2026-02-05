-- Sample Data for Vehicle Showroom Management System
-- Updated for showroom_service_db database

USE showroom_service_db;

-- Insert Sample Users
INSERT INTO User_Details (Name, DOB, Contact, Email, Aadhar_License, No_of_Vehicles) VALUES
('Rajesh Kumar', '1990-05-15', '9876543210', 'rajesh@example.com', '123456789012', 2),
('Priya Sharma', '1988-08-22', '9876543211', 'priya@example.com', '123456789013', 1),
('Amit Patel', '1992-11-10', '9876543212', 'amit@example.com', '123456789014', 0),
('Sneha Reddy', '1995-03-25', '9876543213', 'sneha@example.com', '123456789015', 1),
('Vikram Singh', '1987-07-18', '9876543214', 'vikram@example.com', '123456789016', 3);

-- Insert Sample Showrooms
INSERT INTO Showroom (Name, Address, Contact, Status, Opening_Time, Closing_Time) VALUES
('Premium Motors - Downtown', '123 Main Street, Downtown, City - 560001', '080-12345678', 'Open', '09:00:00', '20:00:00'),
('Elite Auto Showroom', '456 Park Avenue, Midtown, City - 560002', '080-12345679', 'Open', '10:00:00', '19:00:00'),
('Speed Wheels', '789 Highway Road, Suburb, City - 560003', '080-12345680', 'Open', '09:30:00', '20:30:00'),
('City Motors', '321 Market Street, Downtown, City - 560004', '080-12345681', 'Closed', '09:00:00', '18:00:00');

-- Insert Sample Vehicles
INSERT INTO Vehicle (Type, Brand, Model, Price, Availability, ShowroomID, Year, Color, Mileage) VALUES
('Car', 'Honda', 'City', 1500000.00, 'Available', 1, 2023, 'White', '15 kmpl'),
('Car', 'Maruti', 'Swift', 800000.00, 'Available', 1, 2023, 'Red', '23 kmpl'),
('Bike', 'Yamaha', 'MT-15', 180000.00, 'Available', 2, 2023, 'Blue', '50 kmpl'),
('Bike', 'Royal Enfield', 'Classic 350', 200000.00, 'Sold', 2, 2023, 'Black', '35 kmpl'),
('Scooter', 'Honda', 'Activa', 75000.00, 'Available', 3, 2023, 'Grey', '60 kmpl'),
('Car', 'Hyundai', 'i20', 900000.00, 'Rented', 1, 2022, 'Silver', '18 kmpl'),
('Bike', 'Bajaj', 'Pulsar 150', 120000.00, 'Available', 3, 2023, 'Red', '45 kmpl'),
('Car', 'Tata', 'Nexon', 1200000.00, 'Available', 2, 2023, 'Blue', '17 kmpl'),
('Bike', 'KTM', 'Duke 200', 220000.00, 'Available', 2, 2023, 'Orange', '35 kmpl'),
('Scooter', 'TVS', 'Jupiter', 70000.00, 'Available', 3, 2023, 'Black', '55 kmpl');

-- Insert Sample Service Centers
INSERT INTO Service_Center (Name, Location, Contact, Status, Opening_Time, Closing_Time, Available_Slots, Total_Slots) VALUES
('City Service Center - Downtown', '123 Service Lane, Downtown, City - 560001', '080-22345678', 'Open', '08:00:00', '18:00:00', 8, 20),
('Premium Service Hub', '456 Service Road, Midtown, City - 560002', '080-22345679', 'Open', '09:00:00', '19:00:00', 5, 15),
('Express Service Center', '789 Quick Lane, Suburb, City - 560003', '080-22345680', 'Open', '08:30:00', '17:30:00', 12, 20),
('24/7 Service Point', '321 Round Clock Street, Downtown, City - 560004', '080-22345681', 'Closed', '00:00:00', '23:59:59', 0, 10);

-- Insert Sample Service Bookings
INSERT INTO Service_Booking (UserID, VehicleNo, CenterID, Booking_Date, Service_Date, Status, Service_Type, Estimated_Cost) VALUES
(1, 'KA01AB1234', 1, '2024-01-15', '2024-01-20', 'Confirmed', 'Regular Service', 2500.00),
(2, 'KA02CD5678', 2, '2024-01-16', '2024-01-22', 'Pending', 'Oil Change', 800.00),
(1, 'KA01EF9012', 1, '2024-01-10', '2024-01-25', 'In Progress', 'Full Service', 5000.00),
(4, 'KA03GH3456', 3, '2024-01-18', '2024-01-28', 'Pending', 'Brake Service', 1500.00);

-- Insert Sample Rental Services
INSERT INTO Rental_Service (UserID, VehicleID, StartDate, EndDate, Members, Est_KM, Price, Status) VALUES
(3, 6, '2024-01-20', '2024-01-25', 4, 500, 15000.00, 'Active'),
(5, 2, '2024-01-22', '2024-01-24', 2, 300, 8000.00, 'Active');

-- Insert Sample Referrals
INSERT INTO Referral (UserID, ReferredUserID, CouponCode, RewardStatus, Discount_Percent, Reward_Type, Expires_At) VALUES
(1, 2, 'REF001', 'Redeemed', 10, 'Service Discount', '2024-06-30'),
(1, 3, 'REF002', 'Pending', 15, 'Purchase Discount', '2024-06-30'),
(2, 4, 'REF003', 'Pending', 10, 'Service Discount', '2024-07-31'),
(4, 5, 'REF004', 'Pending', 20, 'Rental Discount', '2024-08-31');

-- Insert Sample Reminders
INSERT INTO Reminder (UserID, VehicleID, VehicleNo, ServiceDate, ReminderDate, Status, Message) VALUES
(1, NULL, 'KA01AB1234', '2024-02-15', '2024-02-10', 'Active', 'Your vehicle service is due on 2024-02-15'),
(1, NULL, 'KA01EF9012', '2024-03-10', '2024-03-05', 'Active', 'Regular maintenance reminder for your vehicle'),
(2, NULL, 'KA02CD5678', '2024-02-20', '2024-02-15', 'Active', 'Service reminder: Your vehicle needs attention'),
(4, NULL, 'KA03GH3456', '2024-02-25', '2024-02-20', 'Active', 'Upcoming service date: 2024-02-25');

-- Insert Sample Owned Vehicles
INSERT INTO Owned_Vehicles (UserID, VehicleNo, VehicleType, Brand, Model, PurchaseDate, LastServiceDate, NextServiceDate) VALUES
(1, 'KA01AB1234', 'Car', 'Honda', 'City', '2022-05-10', '2023-11-15', '2024-02-15'),
(1, 'KA01EF9012', 'Bike', 'Yamaha', 'MT-15', '2023-01-20', '2023-10-10', '2024-03-10'),
(2, 'KA02CD5678', 'Scooter', 'Honda', 'Activa', '2023-06-15', '2023-12-20', '2024-02-20'),
(4, 'KA03GH3456', 'Bike', 'Royal Enfield', 'Classic 350', '2022-08-25', '2023-11-25', '2024-02-25'),
(5, 'KA04IJ7890', 'Car', 'Hyundai', 'i20', '2021-03-10', '2023-09-15', '2024-03-15'),
(5, 'KA04KL2345', 'Car', 'Maruti', 'Swift', '2023-07-20', '2023-12-10', '2024-04-10'),
(5, 'KA04MN6789', 'Bike', 'Bajaj', 'Pulsar', '2022-11-05', '2023-10-05', '2024-04-05');

-- Insert Sample Coupons
INSERT INTO Coupons (CouponCode, UserID, Discount_Percent, Discount_Amount, Min_Purchase, Max_Discount, Status, Expires_At) VALUES
('REF001', 1, 10, NULL, 1000.00, 5000.00, 'Used', '2024-06-30'),
('REF002', 1, 15, NULL, 5000.00, 10000.00, 'Active', '2024-06-30'),
('REF003', 2, 10, NULL, 500.00, 2000.00, 'Active', '2024-07-31'),
('REF004', 4, 20, NULL, 2000.00, 5000.00, 'Active', '2024-08-31'),
('WELCOME10', NULL, 10, NULL, 1000.00, 3000.00, 'Active', '2024-12-31');

