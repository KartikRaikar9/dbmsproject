# MySQL Workbench Connection Guide

## ✅ Connection Status
Your MySQL connection is working! Here's what we found:
- **MySQL Version**: 8.0.44
- **Database**: showroom_service_db
- **Tables Found**: 11 tables already exist

## Connecting via MySQL Workbench

### Step 1: Open MySQL Workbench
1. Launch MySQL Workbench from Start Menu
2. You should see your connection in the home screen

### Step 2: Connect to Your Server
1. Click on your MySQL connection (usually named "Local instance MySQL80" or similar)
2. Enter password: **ROOT** (if prompted)
3. Click "OK"

### Step 3: Select Your Database
1. In the left sidebar (SCHEMAS panel), find `showroom_service_db`
2. Click the refresh icon if you don't see it
3. Expand `showroom_service_db` to see all tables

### Step 4: View Existing Tables
You should see these tables:
- coupon
- coupon_redemption
- referral
- reminder
- rental_service
- service_booking
- service_center
- showroom
- user_detail
- user_details
- vehicle

## Importing Schema (If Needed)

### Option A: Import New Schema
If you want to use the project's schema:

1. **File** → **Open SQL Script**
2. Navigate to: `database/schema_with_if_exists.sql`
3. Click **Execute** (⚡ icon) or press `Ctrl+Shift+Enter`
4. Check for any errors in the output panel

### Option B: View Current Schema
To see your current table structures:

1. Right-click on a table name
2. Select **Table Inspector** or **Send to SQL Editor** → **Create Statement**

## Running Queries

### Test Query
```sql
USE showroom_service_db;
SELECT * FROM showroom LIMIT 5;
```

### Check Table Counts
```sql
SELECT 
    'user_details' as table_name, COUNT(*) as count FROM user_details
UNION ALL
SELECT 'showroom', COUNT(*) FROM showroom
UNION ALL
SELECT 'vehicle', COUNT(*) FROM vehicle
UNION ALL
SELECT 'service_center', COUNT(*) FROM service_center;
```

### View All Tables
```sql
SHOW TABLES;
```

## Importing Sample Data

If you want to import sample data:

1. **File** → **Open SQL Script**
2. Navigate to: `database/sample_data.sql`
3. **Important**: Make sure you're using the correct database:
   ```sql
   USE showroom_service_db;
   ```
4. Click **Execute**

## Connection Settings

Your current connection settings (from .env):
- **Host**: localhost1
- **User**: root
- **Password**: ROOT
- **Database**: showroom_service_db
- **Port**: 3306 (default)

## Troubleshooting

### Can't Connect?
1. Check MySQL service is running:
   - Open Services (`services.msc`)
   - Find "MySQL80"
   - Ensure it's "Running"

### Wrong Database?
- Update `.env` file with correct database name
- Or create new database: `CREATE DATABASE showroom_db;`

### Permission Denied?
- Verify username and password
- Check user privileges in MySQL

## Quick Commands for Workbench

### Create New Database
```sql
CREATE DATABASE IF NOT EXISTS showroom_db;
USE showroom_db;
```

### Drop and Recreate (Careful!)
```sql
DROP DATABASE IF EXISTS showroom_db;
CREATE DATABASE showroom_db;
USE showroom_db;
```

### Export Data
1. Right-click database
2. **Data Export**
3. Select tables to export
4. Choose export location

## Next Steps

1. ✅ Connection verified
2. ✅ Database found: `showroom_service_db`
3. ✅ Tables exist
4. ⏭️ Start the server: `cmd /c npm start`
5. ⏭️ Open browser: http://localhost:3000

Your database is ready! You can now start the server.


