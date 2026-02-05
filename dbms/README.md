# Vehicle Showroom Management System

A comprehensive DBMS project implementing a vehicle showroom management system with features for showrooms, service centers, rental services, referrals, and reminders.

## Features

### 1. User Authentication
- Login/Sign up with phone number or email
- Google OAuth integration (ready for implementation)
- Profile management with photo upload (Aadhar/License)
- Secure password hashing with bcrypt

### 2. Showroom Management
- Browse multiple showrooms
- View showroom details (address, contact, status, timings)
- Filter and search vehicles by type, brand, price, availability
- View vehicle details (specifications, pricing, availability)

### 3. Service Center
- Browse service centers by location
- Check availability of service slots
- Book service appointments with vehicle number
- Track service booking status
- View service history

### 4. Rental Service
- Rent unused/unsold vehicles
- Book rentals with start/end dates
- Track rental history
- Calculate rental prices

### 5. Referral System
- Refer new customers
- Generate unique coupon codes
- Track referral rewards
- Manage discount coupons

### 6. Service Reminders
- Set reminders for vehicle service dates
- Automatic reminder notifications
- Track reminder status
- View pending reminders

### 7. Profile Management
- View and edit personal information
- Manage owned vehicles
- Upload Aadhar/License documents
- View service history and bookings

## Database Schema

The project uses MySQL with the following main tables:

- **User_Details**: User information and authentication
- **Showroom**: Showroom details and status
- **Vehicle**: Vehicle inventory with availability
- **Service_Center**: Service center locations and slots
- **Service_Booking**: Service appointment bookings
- **Rental_Service**: Vehicle rental bookings
- **Referral**: Referral tracking and rewards
- **Reminder**: Service reminder management
- **Owned_Vehicles**: User's owned vehicles
- **Coupons**: Discount coupon management

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd "dbms project"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE showroom_db;
```

2. Import the schema:
```bash
mysql -u root -p showroom_db < database/schema.sql
```

3. (Optional) Import sample data:
```bash
mysql -u root -p showroom_db < database/sample_data.sql
```

### Step 4: Environment Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` file with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=showroom_db
PORT=3000
JWT_SECRET=your-secret-key
```

### Step 5: Create Uploads Directory
```bash
mkdir uploads
```

### Step 6: Start the Server
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Project Structure

```
dbms project/
├── database/
│   ├── schema.sql          # Database schema
│   └── sample_data.sql     # Sample data
├── public/
│   ├── index.html          # Home page
│   ├── showrooms.html      # Showrooms page
│   ├── service.html        # Service center page
│   ├── rental.html         # Rental service page
│   ├── profile.html        # User profile page
│   ├── styles.css          # Main stylesheet
│   ├── auth.js             # Authentication logic
│   └── script.js           # Common scripts
├── uploads/                # User uploaded files
├── server.js               # Express server
├── package.json            # Dependencies
├── .env.example            # Environment template
└── README.md               # This file
```

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Showrooms
- `GET /api/showrooms` - Get all showrooms
- `GET /api/showrooms/:id` - Get showroom details
- `GET /api/showrooms/:id/vehicles` - Get vehicles by showroom

### Vehicles
- `GET /api/search/vehicles` - Search vehicles

### Service Centers
- `GET /api/service-centers` - Get all service centers
- `GET /api/service-centers/:id` - Get service center details
- `POST /api/service-booking` - Book service
- `GET /api/service-bookings` - Get user bookings

### Rental
- `GET /api/rental/vehicles` - Get available rental vehicles
- `POST /api/rental/book` - Book rental
- `GET /api/rental/my-rentals` - Get user rentals

### Referrals
- `POST /api/referral` - Create referral
- `GET /api/referral/my-referrals` - Get user referrals
- `GET /api/coupons` - Get user coupons

### Reminders
- `POST /api/reminder` - Create reminder
- `GET /api/reminders` - Get user reminders
- `PUT /api/reminders/:id` - Update reminder status

### Owned Vehicles
- `POST /api/owned-vehicles` - Add owned vehicle

## Usage

1. **Access the Website**: Open `http://localhost:3000` in your browser

2. **Register/Login**: 
   - Click "Login" button
   - Sign up with your details or login with existing credentials
   - Upload Aadhar/License photo (optional)

3. **Browse Showrooms**:
   - Navigate to "Showrooms" page
   - Filter vehicles by type, availability, price
   - View vehicle details

4. **Book Service**:
   - Go to "Service Center" page
   - Select a service center
   - Book service with your vehicle number

5. **Rent Vehicles**:
   - Visit "Rental" page
   - Browse available rental vehicles
   - Book rental with dates and details

6. **Manage Profile**:
   - Go to "Profile" page
   - Add owned vehicles
   - Set service reminders
   - View referrals and coupons

## Database Queries Examples

### Get all available vehicles
```sql
SELECT * FROM Vehicle WHERE Availability = 'Available';
```

### Get user service bookings
```sql
SELECT sb.*, sc.Name as CenterName 
FROM Service_Booking sb 
JOIN Service_Center sc ON sb.CenterID = sc.CenterID 
WHERE sb.UserID = ?;
```

### Get active reminders
```sql
SELECT * FROM Reminder 
WHERE Status = 'Active' AND ReminderDate <= CURDATE();
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT, bcrypt
- **File Upload**: Multer
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Icons**: Font Awesome

## Future Enhancements

- [ ] Google OAuth integration
- [ ] Email notifications for reminders
- [ ] Payment gateway integration
- [ ] Advanced search and filters
- [ ] Admin dashboard
- [ ] Mobile app
- [ ] Real-time notifications
- [ ] Vehicle image uploads
- [ ] Service history tracking
- [ ] Rating and reviews

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is created for educational purposes as a DBMS project.

## Support

For issues or questions, please create an issue in the repository.

---

**Note**: This is a demonstration project. For production use, ensure:
- Strong JWT secret
- Secure password policies
- Input validation and sanitization
- SQL injection prevention (already implemented with parameterized queries)
- HTTPS for secure communication
- Proper error handling and logging




