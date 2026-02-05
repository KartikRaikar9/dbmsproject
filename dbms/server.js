const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Database Connection
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'showroom_service_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// File Upload Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image and PDF files are allowed!'));
        }
    }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Authentication Middleware
const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
};

// ==================== AUTHENTICATION ROUTES ====================

// User Registration
app.post('/api/register', upload.single('photo'), async (req, res) => {
    try {
        const { name, dob, contact, email, password, aadharLicense, noOfVehicles, googleId } = req.body;
        const photoPath = req.file ? req.file.path : null;

        // Check if user already exists
        const [existing] = await pool.execute(
            'SELECT * FROM user_details WHERE Contact = ? OR Email = ?',
            [contact, email]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'User already exists with this contact or email' });
        }

        let passwordHash = null;
        if (password) {
            passwordHash = await bcrypt.hash(password, 10);
        }

        // Add Password_Hash column if it doesn't exist (for compatibility)
        try {
            await pool.execute('ALTER TABLE user_details ADD COLUMN Password_Hash VARCHAR(255)');
        } catch (e) {
            // Column might already exist, ignore
        }

        const [result] = await pool.execute(
            `INSERT INTO user_details (Name, DOB, Contact, Email, AadhaarNumber, AadhaarPhotoURL, No_of_Vehicles, Password_Hash) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, dob, contact, email || null, aadharLicense || null, photoPath, noOfVehicles || 0, passwordHash]
        );

        const token = jwt.sign({ userId: result.insertId, contact }, JWT_SECRET, { expiresIn: '7d' });

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                userId: result.insertId,
                name,
                contact,
                email
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed', details: error.message });
    }
});

// User Login
app.post('/api/login', async (req, res) => {
    try {
        const { contact, email, password, googleId } = req.body;

        let query = 'SELECT * FROM user_details WHERE ';
        let params = [];

        if (googleId) {
            // Google login not implemented yet
            return res.status(400).json({ error: 'Google login not yet implemented' });
        } else if (contact) {
            query += 'Contact = ?';
            params = [contact];
        } else if (email) {
            query += 'Email = ?';
            params = [email];
        } else {
            return res.status(400).json({ error: 'Contact or email required' });
        }

        const [users] = await pool.execute(query, params);

        if (users.length === 0) {
            return res.status(401).json({ error: 'User not found' });
        }

        const user = users[0];

        // If password provided, verify it
        if (password) {
            if (!user.Password_Hash) {
                // User doesn't have a password set, allow login for now (or require password setup)
                // For demo purposes, we'll allow login without password if not set
                // In production, you should require password setup
            } else {
                const validPassword = await bcrypt.compare(password, user.Password_Hash);
                if (!validPassword) {
                    return res.status(401).json({ error: 'Invalid password' });
                }
            }
        } else {
            // Password required for login
            return res.status(400).json({ error: 'Password required' });
        }

        const token = jwt.sign({ userId: user.UserID, contact: user.Contact }, JWT_SECRET, { expiresIn: '7d' });

        res.json({
            message: 'Login successful',
            token,
            user: {
                userId: user.UserID,
                name: user.Name,
                contact: user.Contact,
                email: user.Email,
                noOfVehicles: user.No_of_Vehicles || 0
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed', details: error.message });
    }
});

// ==================== USER PROFILE ROUTES ====================

// Get User Profile
app.get('/api/profile', authenticateToken, async (req, res) => {
    try {
        const [users] = await pool.execute(
            'SELECT UserID, Name, DOB, Contact, Email, AadhaarNumber, AadhaarPhotoURL, No_of_Vehicles FROM user_details WHERE UserID = ?',
            [req.user.userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const user = users[0];
        // Map to expected format
        user.Aadhar_License = user.AadhaarNumber;
        user.Photo_Path = user.AadhaarPhotoURL;

        // Get owned vehicles (if table exists)
        let vehicles = [];
        try {
            const [ownedVehicles] = await pool.execute(
                'SELECT * FROM owned_vehicles WHERE UserID = ?',
                [req.user.userId]
            );
            vehicles = ownedVehicles;
        } catch (e) {
            // Table might not exist
        }

        res.json({
            user,
            ownedVehicles: vehicles
        });
    } catch (error) {
        console.error('Profile error:', error);
        res.status(500).json({ error: 'Failed to fetch profile', details: error.message });
    }
});

// Update User Profile
app.put('/api/profile', authenticateToken, upload.single('photo'), async (req, res) => {
    try {
        const { name, dob, contact, email, aadharLicense, noOfVehicles } = req.body;
        const photoPath = req.file ? req.file.path : null;

        const updateFields = [];
        const updateValues = [];

        if (name) { updateFields.push('Name = ?'); updateValues.push(name); }
        if (dob) { updateFields.push('DOB = ?'); updateValues.push(dob); }
        if (contact) { updateFields.push('Contact = ?'); updateValues.push(contact); }
        if (email) { updateFields.push('Email = ?'); updateValues.push(email); }
        if (aadharLicense) { updateFields.push('Aadhar_License = ?'); updateValues.push(aadharLicense); }
        if (photoPath) { updateFields.push('Photo_Path = ?'); updateValues.push(photoPath); }
        if (noOfVehicles !== undefined) { updateFields.push('No_of_Vehicles = ?'); updateValues.push(noOfVehicles); }

        if (updateFields.length === 0) {
            return res.status(400).json({ error: 'No fields to update' });
        }

        updateValues.push(req.user.userId);

        // Map field names to database columns
        const fieldMap = {
            'Aadhar_License': 'AadhaarNumber',
            'Photo_Path': 'AadhaarPhotoURL'
        };
        
        const mappedFields = updateFields.map(f => {
            const [field] = f.split(' = ');
            return fieldMap[field] ? f.replace(field, fieldMap[field]) : f;
        });

        await pool.execute(
            `UPDATE user_details SET ${mappedFields.join(', ')} WHERE UserID = ?`,
            updateValues
        );

        res.json({ message: 'Profile updated successfully' });
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({ error: 'Failed to update profile', details: error.message });
    }
});

// ==================== SHOWROOM ROUTES ====================

// Get All Showrooms
app.get('/api/showrooms', async (req, res) => {
    try {
        const [showrooms] = await pool.execute(
            'SELECT * FROM showroom ORDER BY Name'
        );
        res.json(showrooms);
    } catch (error) {
        console.error('Showrooms error:', error);
        res.status(500).json({ error: 'Failed to fetch showrooms', details: error.message });
    }
});

// Get Showroom by ID
app.get('/api/showrooms/:id', async (req, res) => {
    try {
        const [showrooms] = await pool.execute(
            'SELECT * FROM showroom WHERE ShowroomID = ?',
            [req.params.id]
        );

        if (showrooms.length === 0) {
            return res.status(404).json({ error: 'Showroom not found' });
        }

        // Get vehicles in this showroom
        const [vehicles] = await pool.execute(
            'SELECT * FROM vehicle WHERE ShowroomID = ?',
            [req.params.id]
        );

        res.json({
            showroom: showrooms[0],
            vehicles
        });
    } catch (error) {
        console.error('Showroom error:', error);
        res.status(500).json({ error: 'Failed to fetch showroom', details: error.message });
    }
});

// Get Vehicles by Showroom
app.get('/api/showrooms/:id/vehicles', async (req, res) => {
    try {
        const { availability, type } = req.query;
        let query = 'SELECT * FROM vehicle WHERE ShowroomID = ?';
        const params = [req.params.id];

        if (availability) {
            query += ' AND Availability = ?';
            params.push(availability);
        }

        if (type) {
            query += ' AND Type = ?';
            params.push(type);
        }

        const [vehicles] = await pool.execute(query, params);
        res.json(vehicles);
    } catch (error) {
        console.error('Vehicles error:', error);
        res.status(500).json({ error: 'Failed to fetch vehicles', details: error.message });
    }
});

// ==================== SERVICE CENTER ROUTES ====================

// Get All Service Centers
app.get('/api/service-centers', async (req, res) => {
    try {
        const [centers] = await pool.execute(
            'SELECT * FROM service_center ORDER BY Name'
        );
        res.json(centers);
    } catch (error) {
        console.error('Service centers error:', error);
        res.status(500).json({ error: 'Failed to fetch service centers', details: error.message });
    }
});

// Get Service Center by ID
app.get('/api/service-centers/:id', async (req, res) => {
    try {
        const [centers] = await pool.execute(
            'SELECT * FROM service_center WHERE CenterID = ?',
            [req.params.id]
        );

        if (centers.length === 0) {
            return res.status(404).json({ error: 'Service center not found' });
        }

        res.json(centers[0]);
    } catch (error) {
        console.error('Service center error:', error);
        res.status(500).json({ error: 'Failed to fetch service center', details: error.message });
    }
});

// Book Service
app.post('/api/service-booking', authenticateToken, async (req, res) => {
    try {
        const { vehicleNo, centerId, bookingDate, serviceDate, serviceType, description, estimatedCost } = req.body;

        // Check if slots are available
        const [centers] = await pool.execute(
            'SELECT Available_Slots FROM service_center WHERE CenterID = ?',
            [centerId]
        );

        if (centers.length === 0) {
            return res.status(404).json({ error: 'Service center not found' });
        }

        if (centers[0].Available_Slots <= 0) {
            return res.status(400).json({ error: 'No slots available at this service center' });
        }

        // Create booking
        const [result] = await pool.execute(
            `INSERT INTO service_booking (UserID, VehicleNo, CenterID, Date, SlotLabel, Status, Notes) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [req.user.userId, vehicleNo, centerId, serviceDate, 'Morning', 'PENDING', description || serviceType]
        );

        // Decrease available slots
        await pool.execute(
            'UPDATE service_center SET Available_Slots = Available_Slots - 1 WHERE CenterID = ?',
            [centerId]
        );

        res.status(201).json({
            message: 'Service booked successfully',
            bookingId: result.insertId
        });
    } catch (error) {
        console.error('Service booking error:', error);
        res.status(500).json({ error: 'Failed to book service', details: error.message });
    }
});

// Get User Service Bookings
app.get('/api/service-bookings', authenticateToken, async (req, res) => {
    try {
        const [bookings] = await pool.execute(
            `SELECT sb.*, sc.Name as CenterName, sc.Location 
             FROM service_booking sb 
             JOIN service_center sc ON sb.CenterID = sc.CenterID 
             WHERE sb.UserID = ? 
             ORDER BY sb.Date DESC`,
            [req.user.userId]
        );
        res.json(bookings);
    } catch (error) {
        console.error('Service bookings error:', error);
        res.status(500).json({ error: 'Failed to fetch service bookings', details: error.message });
    }
});

// ==================== RENTAL SERVICE ROUTES ====================

// Get Available Rental Vehicles
app.get('/api/rental/vehicles', async (req, res) => {
    try {
        const [vehicles] = await pool.execute(
            `SELECT v.*, s.Name as ShowroomName, s.Address as ShowroomAddress 
             FROM vehicle v 
             LEFT JOIN showroom s ON v.ShowroomID = s.ShowroomID 
             WHERE v.Availability IN ('AVAILABLE', 'RESERVED') 
             ORDER BY v.Type, v.Brand`
        );
        res.json(vehicles);
    } catch (error) {
        console.error('Rental vehicles error:', error);
        res.status(500).json({ error: 'Failed to fetch rental vehicles', details: error.message });
    }
});

// Book Rental
app.post('/api/rental/book', authenticateToken, async (req, res) => {
    try {
        const { vehicleId, startDate, endDate, members, estKm, price } = req.body;

        // Check vehicle availability
        const [vehicles] = await pool.execute(
            'SELECT Availability FROM vehicle WHERE VehicleID = ?',
            [vehicleId]
        );

        if (vehicles.length === 0) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        if (vehicles[0].Availability === 'UNAVAILABLE') {
            return res.status(400).json({ error: 'Vehicle is not available for rental' });
        }

        // Create rental booking
        const [result] = await pool.execute(
            `INSERT INTO rental_service (UserID, VehicleID, StartDate, EndDate, Members, Est_KM, Price, Status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [req.user.userId, vehicleId, startDate, endDate, members || 1, estKm, price, 'ACTIVE']
        );

        // Update vehicle availability
        await pool.execute(
            'UPDATE vehicle SET Availability = ? WHERE VehicleID = ?',
            ['RESERVED', vehicleId]
        );

        res.status(201).json({
            message: 'Rental booked successfully',
            rentalId: result.insertId
        });
    } catch (error) {
        console.error('Rental booking error:', error);
        res.status(500).json({ error: 'Failed to book rental', details: error.message });
    }
});

// Get User Rentals
app.get('/api/rental/my-rentals', authenticateToken, async (req, res) => {
    try {
        const [rentals] = await pool.execute(
            `SELECT r.*, v.Type, v.Brand, v.Model, v.Color 
             FROM rental_service r 
             JOIN vehicle v ON r.VehicleID = v.VehicleID 
             WHERE r.UserID = ? 
             ORDER BY r.StartDate DESC`,
            [req.user.userId]
        );
        res.json(rentals);
    } catch (error) {
        console.error('Rentals error:', error);
        res.status(500).json({ error: 'Failed to fetch rentals', details: error.message });
    }
});

// ==================== REFERRAL ROUTES ====================

// Create Referral
app.post('/api/referral', authenticateToken, async (req, res) => {
    try {
        const { referredUserId } = req.body;
        const referrerId = req.user.userId;

        if (referrerId === referredUserId) {
            return res.status(400).json({ error: 'Cannot refer yourself' });
        }

        // Generate unique coupon code
        const couponCode = 'REF' + Date.now().toString().slice(-6);

        // Create referral
        const [result] = await pool.execute(
            `INSERT INTO referral (UserID, ReferredUserID, CouponCode, RewardStatus) 
             VALUES (?, ?, ?, ?)`,
            [referrerId, referredUserId, couponCode, 'PENDING']
        );

        // Create coupon for referrer (if coupon table exists)
        try {
            await pool.execute(
                `INSERT INTO coupon (CouponCode, UserID, DiscountPercent, MinPurchase, MaxDiscount, Status, ExpiresAt) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [couponCode, referrerId, 10, 1000, 5000, 'ACTIVE', new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)]
            );
        } catch (e) {
            // Coupon table might not exist or have different structure
            console.log('Coupon creation skipped:', e.message);
        }

        res.status(201).json({
            message: 'Referral created successfully',
            referralId: result.insertId,
            couponCode
        });
    } catch (error) {
        console.error('Referral error:', error);
        res.status(500).json({ error: 'Failed to create referral', details: error.message });
    }
});

// Get User Referrals
app.get('/api/referral/my-referrals', authenticateToken, async (req, res) => {
    try {
        const [referrals] = await pool.execute(
            `SELECT r.*, u.Name as ReferredUserName, u.Contact as ReferredUserContact 
             FROM referral r 
             JOIN user_details u ON r.ReferredUserID = u.UserID 
             WHERE r.UserID = ? 
             ORDER BY r.CreatedAt DESC`,
            [req.user.userId]
        );
        res.json(referrals);
    } catch (error) {
        console.error('Referrals error:', error);
        res.status(500).json({ error: 'Failed to fetch referrals', details: error.message });
    }
});

// Get User Coupons
app.get('/api/coupons', authenticateToken, async (req, res) => {
    try {
        const [coupons] = await pool.execute(
            'SELECT * FROM coupon WHERE UserID = ? AND Status = ? ORDER BY ExpiresAt',
            [req.user.userId, 'ACTIVE']
        );
        res.json(coupons);
    } catch (error) {
        console.error('Coupons error:', error);
        res.status(500).json({ error: 'Failed to fetch coupons', details: error.message });
    }
});

// ==================== REMINDER ROUTES ====================

// Create Reminder
app.post('/api/reminder', authenticateToken, async (req, res) => {
    try {
        const { vehicleId, vehicleNo, serviceDate, reminderDate, message } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO reminder (UserID, VehicleID, VehicleNo, ServiceDate, ReminderDate, Status, Channel) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [req.user.userId, vehicleId || null, vehicleNo, serviceDate, reminderDate, 'SCHEDULED', 'EMAIL']
        );

        res.status(201).json({
            message: 'Reminder created successfully',
            reminderId: result.insertId
        });
    } catch (error) {
        console.error('Reminder error:', error);
        res.status(500).json({ error: 'Failed to create reminder', details: error.message });
    }
});

// Get User Reminders
app.get('/api/reminders', authenticateToken, async (req, res) => {
    try {
        const { status } = req.query;
        let query = 'SELECT * FROM reminder WHERE UserID = ?';
        const params = [req.user.userId];

        if (status) {
            query += ' AND Status = ?';
            params.push(status);
        }

        query += ' ORDER BY ReminderDate ASC';

        const [reminders] = await pool.execute(query, params);
        res.json(reminders);
    } catch (error) {
        console.error('Reminders error:', error);
        res.status(500).json({ error: 'Failed to fetch reminders', details: error.message });
    }
});

// Get Pending Reminders (for cron job or scheduled task)
app.get('/api/reminders/pending', async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];
        const [reminders] = await pool.execute(
            `SELECT r.*, u.Name, u.Contact, u.Email 
             FROM reminder r 
             JOIN user_details u ON r.UserID = u.UserID 
             WHERE r.Status = ? AND r.ReminderDate <= ?`,
            ['SCHEDULED', today]
        );
        res.json(reminders);
    } catch (error) {
        console.error('Pending reminders error:', error);
        res.status(500).json({ error: 'Failed to fetch pending reminders', details: error.message });
    }
});

// Update Reminder Status
app.put('/api/reminders/:id', authenticateToken, async (req, res) => {
    try {
        const { status } = req.body;
        await pool.execute(
            'UPDATE reminder SET Status = ? WHERE ReminderID = ? AND UserID = ?',
            [status, req.params.id, req.user.userId]
        );
        res.json({ message: 'Reminder updated successfully' });
    } catch (error) {
        console.error('Reminder update error:', error);
        res.status(500).json({ error: 'Failed to update reminder', details: error.message });
    }
});

// ==================== OWNED VEHICLES ROUTES ====================

// Add Owned Vehicle
app.post('/api/owned-vehicles', authenticateToken, async (req, res) => {
    try {
        const { vehicleNo, vehicleType, brand, model, purchaseDate, lastServiceDate, nextServiceDate } = req.body;

        // Check if owned_vehicles table exists, if not skip
        let result = null;
        try {
            [result] = await pool.execute(
                `INSERT INTO owned_vehicles (UserID, VehicleNo, VehicleType, Brand, Model, PurchaseDate, LastServiceDate, NextServiceDate) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [req.user.userId, vehicleNo, vehicleType, brand, model, purchaseDate, lastServiceDate, nextServiceDate]
            );
        } catch (e) {
            // Table might not exist
            console.log('Owned vehicles table not found, skipping insert');
        }

        // Update user's vehicle count
        await pool.execute(
            'UPDATE user_details SET No_of_Vehicles = No_of_Vehicles + 1 WHERE UserID = ?',
            [req.user.userId]
        );

        // Create reminder if nextServiceDate is provided
        if (nextServiceDate) {
            const reminderDate = new Date(nextServiceDate);
            reminderDate.setDate(reminderDate.getDate() - 5); // 5 days before service

            await pool.execute(
                `INSERT INTO reminder (UserID, VehicleNo, ServiceDate, ReminderDate, Status, Channel) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    req.user.userId,
                    vehicleNo,
                    nextServiceDate,
                    reminderDate.toISOString().split('T')[0],
                    'SCHEDULED',
                    'EMAIL'
                ]
            );
        }

        res.status(201).json({
            message: 'Vehicle added successfully',
            ownershipId: result.insertId
        });
    } catch (error) {
        console.error('Add vehicle error:', error);
        res.status(500).json({ error: 'Failed to add vehicle', details: error.message });
    }
});

// ==================== SEARCH ROUTES ====================

// Search Vehicles
app.get('/api/search/vehicles', async (req, res) => {
    try {
        const { type, brand, minPrice, maxPrice, availability } = req.query;
        let query = 'SELECT * FROM vehicle WHERE 1=1';
        const params = [];

        if (type) {
            query += ' AND Type = ?';
            params.push(type);
        }
        if (brand) {
            query += ' AND Brand = ?';
            params.push(brand);
        }
        if (minPrice) {
            query += ' AND Price >= ?';
            params.push(minPrice);
        }
        if (maxPrice) {
            query += ' AND Price <= ?';
            params.push(maxPrice);
        }
        if (availability) {
            query += ' AND Availability = ?';
            params.push(availability);
        }

        const [vehicles] = await pool.execute(query, params);
        res.json(vehicles);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Search failed', details: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Make sure MySQL database is running and schema is created!');
});




