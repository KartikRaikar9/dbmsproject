// Insert Data Matching Your Actual Database Schema
const mysql = require('mysql2/promise');
require('dotenv').config();

async function insertData() {
    console.log('========================================');
    console.log('Inserting Sample Data (Matching Your Schema)...');
    console.log('========================================\n');

    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'showroom_service_db'
    });

    try {
        console.log('✅ Connected to database\n');

        // Insert Users (matching user_details structure)
        try {
            await connection.execute(`
                INSERT INTO user_details (Name, DOB, Contact, Email, AadhaarNumber, No_of_Vehicles) VALUES
                ('Rajesh Kumar', '1990-05-15', '9876543210', 'rajesh@example.com', '123456789012', 2),
                ('Priya Sharma', '1988-08-22', '9876543211', 'priya@example.com', '123456789013', 1),
                ('Amit Patel', '1992-11-10', '9876543212', 'amit@example.com', '123456789014', 0),
                ('Sneha Reddy', '1995-03-25', '9876543213', 'sneha@example.com', '123456789015', 1),
                ('Vikram Singh', '1987-07-18', '9876543214', 'vikram@example.com', '123456789016', 3)
            `);
            console.log('✅ Users inserted (5 records)');
        } catch (e) {
            console.log('⚠ Users: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Showrooms (matching showroom structure)
        try {
            await connection.execute(`
                INSERT INTO showroom (Name, Address, Contact, Status, Latitude, Longitude) VALUES
                ('Premium Motors - Downtown', '123 Main Street, Downtown, City - 560001', '080-12345678', 'OPEN', 12.9716, 77.5946),
                ('Elite Auto Showroom', '456 Park Avenue, Midtown, City - 560002', '080-12345679', 'OPEN', 12.9352, 77.6245),
                ('Speed Wheels', '789 Highway Road, Suburb, City - 560003', '080-12345680', 'OPEN', 12.9279, 77.6271),
                ('City Motors', '321 Market Street, Downtown, City - 560004', '080-12345681', 'CLOSED', 12.9716, 77.5946)
            `);
            console.log('✅ Showrooms inserted (4 records)');
        } catch (e) {
            console.log('⚠ Showrooms: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Vehicles (matching vehicle structure)
        try {
            await connection.execute(`
                INSERT INTO vehicle (Type, Brand, Model, Price, Availability, ShowroomID, FuelType, Year, Color) VALUES
                ('CAR', 'Honda', 'City', 1500000.00, 'AVAILABLE', 1, 'PETROL', 2023, 'White'),
                ('CAR', 'Maruti', 'Swift', 800000.00, 'AVAILABLE', 1, 'PETROL', 2023, 'Red'),
                ('BIKE', 'Yamaha', 'MT-15', 180000.00, 'AVAILABLE', 2, 'PETROL', 2023, 'Blue'),
                ('BIKE', 'Royal Enfield', 'Classic 350', 200000.00, 'UNAVAILABLE', 2, 'PETROL', 2023, 'Black'),
                ('BIKE', 'Honda', 'Activa', 75000.00, 'AVAILABLE', 3, 'PETROL', 2023, 'Grey'),
                ('CAR', 'Hyundai', 'i20', 900000.00, 'RESERVED', 1, 'PETROL', 2022, 'Silver'),
                ('BIKE', 'Bajaj', 'Pulsar 150', 120000.00, 'AVAILABLE', 3, 'PETROL', 2023, 'Red'),
                ('CAR', 'Tata', 'Nexon', 1200000.00, 'AVAILABLE', 2, 'DIESEL', 2023, 'Blue'),
                ('BIKE', 'KTM', 'Duke 200', 220000.00, 'AVAILABLE', 2, 'PETROL', 2023, 'Orange'),
                ('BIKE', 'TVS', 'Jupiter', 70000.00, 'AVAILABLE', 3, 'PETROL', 2023, 'Black')
            `);
            console.log('✅ Vehicles inserted (10 records)');
        } catch (e) {
            console.log('⚠ Vehicles: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Service Centers (matching service_center structure)
        try {
            await connection.execute(`
                INSERT INTO service_center (Name, Location, Status, Available_Slots, Contact, ShowroomID) VALUES
                ('City Service Center - Downtown', '123 Service Lane, Downtown, City - 560001', 'OPEN', 8, '080-22345678', 1),
                ('Premium Service Hub', '456 Service Road, Midtown, City - 560002', 'OPEN', 5, '080-22345679', 2),
                ('Express Service Center', '789 Quick Lane, Suburb, City - 560003', 'OPEN', 12, '080-22345680', 3),
                ('24/7 Service Point', '321 Round Clock Street, Downtown, City - 560004', 'CLOSED', 0, '080-22345681', 4)
            `);
            console.log('✅ Service Centers inserted (4 records)');
        } catch (e) {
            console.log('⚠ Service Centers: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Service Bookings (matching service_booking structure)
        try {
            await connection.execute(`
                INSERT INTO service_booking (UserID, VehicleNo, CenterID, Date, SlotLabel, Status, Notes) VALUES
                (1, 'KA01AB1234', 1, '2024-01-20', 'Morning', 'CONFIRMED', 'Regular Service'),
                (2, 'KA02CD5678', 2, '2024-01-22', 'Afternoon', 'PENDING', 'Oil Change'),
                (1, 'KA01EF9012', 1, '2024-01-25', 'Evening', 'CONFIRMED', 'Full Service'),
                (4, 'KA03GH3456', 3, '2024-01-28', 'Morning', 'PENDING', 'Brake Service')
            `);
            console.log('✅ Service Bookings inserted (4 records)');
        } catch (e) {
            console.log('⚠ Service Bookings: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Rentals (matching rental_service structure)
        try {
            await connection.execute(`
                INSERT INTO rental_service (UserID, VehicleID, StartDate, EndDate, Members, Est_KM, Price, Status) VALUES
                (3, 6, '2024-01-20', '2024-01-25', 4, 500, 15000.00, 'ACTIVE'),
                (5, 2, '2024-01-22', '2024-01-24', 2, 300, 8000.00, 'ACTIVE')
            `);
            console.log('✅ Rentals inserted (2 records)');
        } catch (e) {
            console.log('⚠ Rentals: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Referrals (matching referral structure)
        try {
            await connection.execute(`
                INSERT INTO referral (UserID, ReferredUserID, CouponCode, RewardStatus) VALUES
                (1, 2, 'REF001', 'REDEEMED'),
                (1, 3, 'REF002', 'PENDING'),
                (2, 4, 'REF003', 'PENDING'),
                (4, 5, 'REF004', 'PENDING')
            `);
            console.log('✅ Referrals inserted (4 records)');
        } catch (e) {
            console.log('⚠ Referrals: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Insert Reminders (matching reminder structure)
        try {
            await connection.execute(`
                INSERT INTO reminder (UserID, VehicleID, VehicleNo, ServiceDate, ReminderDate, Status, Channel) VALUES
                (1, NULL, 'KA01AB1234', '2024-02-15', '2024-02-10', 'SCHEDULED', 'EMAIL'),
                (1, NULL, 'KA01EF9012', '2024-03-10', '2024-03-05', 'SCHEDULED', 'SMS'),
                (2, NULL, 'KA02CD5678', '2024-02-20', '2024-02-15', 'SCHEDULED', 'EMAIL'),
                (4, NULL, 'KA03GH3456', '2024-02-25', '2024-02-20', 'SCHEDULED', 'SMS')
            `);
            console.log('✅ Reminders inserted (4 records)');
        } catch (e) {
            console.log('⚠ Reminders: ' + (e.message.includes('Duplicate') ? 'Some records already exist' : e.message.substring(0, 60)));
        }

        // Verify counts
        console.log('\n========================================');
        console.log('Final Data Counts:');
        console.log('========================================');
        
        const queries = [
            { name: 'Users', table: 'user_details' },
            { name: 'Showrooms', table: 'showroom' },
            { name: 'Vehicles', table: 'vehicle' },
            { name: 'Service Centers', table: 'service_center' },
            { name: 'Service Bookings', table: 'service_booking' },
            { name: 'Rentals', table: 'rental_service' },
            { name: 'Referrals', table: 'referral' },
            { name: 'Reminders', table: 'reminder' }
        ];

        for (const q of queries) {
            try {
                const [rows] = await connection.execute(`SELECT COUNT(*) as count FROM ${q.table}`);
                console.log(`  ${q.name.padEnd(20)}: ${rows[0].count} records`);
            } catch (e) {
                console.log(`  ${q.name.padEnd(20)}: Error - ${e.message.substring(0, 40)}`);
            }
        }

        await connection.end();
        console.log('\n✅ Data insertion completed successfully!');
        console.log('\nYou can now start the server and view the data in your application.');
    } catch (error) {
        console.error('\n❌ Error:', error.message);
        await connection.end();
    }
}

insertData();


