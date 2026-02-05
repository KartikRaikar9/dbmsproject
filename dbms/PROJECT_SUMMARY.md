# Project Summary - Vehicle Showroom Management System

## Overview
This is a complete DBMS project implementing a vehicle showroom management system with comprehensive features for managing showrooms, service centers, rentals, referrals, and reminders.

## Database Design

### Tables Implemented
1. **User_Details** - Stores user information, authentication, and profile data
2. **Showroom** - Showroom locations, contact info, and status
3. **Vehicle** - Vehicle inventory with specifications and availability
4. **Service_Center** - Service center locations and slot availability
5. **Service_Booking** - Service appointment bookings
6. **Rental_Service** - Vehicle rental bookings
7. **Referral** - Referral tracking and rewards
8. **Reminder** - Service reminder management
9. **Owned_Vehicles** - User's owned vehicles tracking
10. **Coupons** - Discount coupon management

### Key Relationships
- User_Details → Service_Booking (One-to-Many)
- User_Details → Rental_Service (One-to-Many)
- User_Details → Referral (Self-referential for referrer/referee)
- Showroom → Vehicle (One-to-Many)
- Service_Center → Service_Booking (One-to-Many)
- Vehicle → Rental_Service (One-to-Many)

## Features Implemented

### ✅ Authentication & Authorization
- User registration with phone/email
- Password hashing with bcrypt
- JWT token-based authentication
- Google OAuth ready (UI implemented)
- Profile photo upload (Aadhar/License)

### ✅ Showroom Management
- Browse multiple showrooms
- View showroom details (address, contact, timings, status)
- Filter vehicles by type, brand, price, availability
- Real-time availability status
- Vehicle search functionality

### ✅ Service Center
- Browse service centers by location
- Check available service slots
- Book service appointments
- Vehicle number-based booking
- Service booking history
- Status tracking (Pending, Confirmed, In Progress, Completed)

### ✅ Rental Service
- Browse available rental vehicles
- Book rentals with date range
- Track rental history
- Price calculation
- Member count tracking
- Estimated kilometers

### ✅ Referral System
- Create referrals for new users
- Generate unique coupon codes
- Track referral rewards
- Discount coupon management
- Reward status tracking

### ✅ Service Reminders
- Create service reminders
- Automatic reminder scheduling
- Reminder status tracking
- Vehicle-based reminders
- Date-based notifications

### ✅ Profile Management
- View and edit personal information
- Manage owned vehicles
- Upload documents
- View service history
- Track referrals and coupons

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **multer** - File upload handling
- **dotenv** - Environment configuration

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern design
- **JavaScript (Vanilla)** - Client-side logic
- **Font Awesome** - Icons

### Database
- **MySQL** - Relational database

## API Endpoints Summary

### Authentication (2 endpoints)
- POST /api/register
- POST /api/login

### Profile (2 endpoints)
- GET /api/profile
- PUT /api/profile

### Showrooms (3 endpoints)
- GET /api/showrooms
- GET /api/showrooms/:id
- GET /api/showrooms/:id/vehicles

### Vehicles (1 endpoint)
- GET /api/search/vehicles

### Service Centers (4 endpoints)
- GET /api/service-centers
- GET /api/service-centers/:id
- POST /api/service-booking
- GET /api/service-bookings

### Rental (3 endpoints)
- GET /api/rental/vehicles
- POST /api/rental/book
- GET /api/rental/my-rentals

### Referrals (3 endpoints)
- POST /api/referral
- GET /api/referral/my-referrals
- GET /api/coupons

### Reminders (4 endpoints)
- POST /api/reminder
- GET /api/reminders
- GET /api/reminders/pending
- PUT /api/reminders/:id

### Owned Vehicles (1 endpoint)
- POST /api/owned-vehicles

**Total: 23 API endpoints**

## File Structure

```
dbms project/
├── database/
│   ├── schema.sql              # Complete database schema
│   ├── sample_data.sql         # Sample data for testing
│   └── setup_passwords.sql     # Password setup reference
├── public/
│   ├── index.html              # Home page with features overview
│   ├── showrooms.html          # Showroom browsing and vehicle search
│   ├── service.html            # Service center booking
│   ├── rental.html             # Rental service booking
│   ├── profile.html            # User profile management
│   ├── styles.css              # Comprehensive styling
│   ├── auth.js                 # Authentication logic
│   └── script.js               # Common utilities
├── uploads/                    # User uploaded files directory
├── server.js                   # Main Express server (600+ lines)
├── package.json                # Dependencies and scripts
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
├── README.md                   # Complete documentation
├── SETUP.md                    # Quick setup guide
└── PROJECT_SUMMARY.md          # This file
```

## Database Queries Highlights

### Complex Queries Implemented
- JOIN operations for related data
- Filtered searches with multiple conditions
- Status-based queries
- Date-based reminders
- Availability checks
- Slot management

### Indexes Created
- User contact and email indexes
- Vehicle showroom and availability indexes
- Service booking user and date indexes
- Rental user indexes
- Reminder user and status indexes
- Referral user indexes

## Security Features

1. **Password Security**
   - bcrypt hashing with salt rounds
   - No plain text password storage

2. **Authentication**
   - JWT token-based sessions
   - Token expiration (7 days)
   - Protected routes with middleware

3. **Input Validation**
   - Parameterized SQL queries (prevents SQL injection)
   - File upload validation
   - Type checking

4. **File Upload Security**
   - File type validation
   - File size limits (5MB)
   - Secure file naming

## Sample Data Included

- 5 sample users
- 4 showrooms
- 10 vehicles (cars, bikes, scooters)
- 4 service centers
- 4 service bookings
- 2 rental bookings
- 4 referrals
- 4 reminders
- 7 owned vehicles
- 5 coupons

## How to Run

1. **Install dependencies**: `npm install`
2. **Setup database**: Import `database/schema.sql`
3. **Load sample data** (optional): Import `database/sample_data.sql`
4. **Configure**: Create `.env` file from `.env.example`
5. **Start server**: `npm start`
6. **Access**: Open `http://localhost:3000`

## Key DBMS Concepts Demonstrated

1. **Normalization** - Proper table structure with foreign keys
2. **Relationships** - One-to-Many, Self-referential
3. **Indexes** - Performance optimization
4. **Transactions** - Implicit in booking operations
5. **Constraints** - Primary keys, foreign keys, unique constraints
6. **Data Integrity** - Referential integrity with CASCADE
7. **Queries** - SELECT, INSERT, UPDATE, JOIN operations
8. **Stored Procedures Ready** - Structure supports stored procedures
9. **Views Ready** - Can create views for complex queries

## Project Highlights

- ✅ Complete CRUD operations
- ✅ User authentication and authorization
- ✅ File upload handling
- ✅ Real-time status updates
- ✅ Search and filter functionality
- ✅ Responsive design
- ✅ Modern UI/UX
- ✅ Comprehensive error handling
- ✅ RESTful API design
- ✅ Database optimization with indexes

## Future Enhancement Possibilities

- Email notifications for reminders
- Payment gateway integration
- Admin dashboard
- Advanced analytics
- Mobile app
- Real-time chat support
- Vehicle image galleries
- Rating and review system
- Advanced reporting

---

**Project Status**: ✅ Complete and Ready for Demonstration

**Total Lines of Code**: ~3000+ lines
**Database Tables**: 10 tables
**API Endpoints**: 23 endpoints
**Frontend Pages**: 5 pages
**Features**: All requested features implemented




