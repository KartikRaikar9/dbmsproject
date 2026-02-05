# MySQL 8 Setup Guide

## Step 1: Install MySQL 8 (if not installed)

Download MySQL 8 from: https://dev.mysql.com/downloads/mysql/

Or use MySQL Installer for Windows.

## Step 2: Start MySQL Service

Make sure MySQL service is running:
- Open Services (services.msc)
- Find "MySQL80" or "MySQL" service
- Start it if not running

Or use command:
```powershell
net start MySQL80
```

## Step 3: Create Database and Import Schema

### Option A: Using MySQL Command Line (if in PATH)

```bash
# Login to MySQL
mysql -u root -p

# Then run:
CREATE DATABASE showroom_db;
USE showroom_db;
SOURCE database/schema.sql;
SOURCE database/sample_data.sql;
EXIT;
```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server (localhost, root user)
3. Open `database/schema.sql` file
4. Execute the script
5. Open `database/sample_data.sql` file
6. Execute the script

### Option C: Using PowerShell (if MySQL is in PATH)

```powershell
# Create database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS showroom_db;"

# Import schema
Get-Content database/schema.sql | mysql -u root -p showroom_db

# Import sample data (optional)
Get-Content database/sample_data.sql | mysql -u root -p showroom_db
```

## Step 4: Configure .env File

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=showroom_db
PORT=3000
JWT_SECRET=your-secret-key-change-this
```

## Step 5: Test Connection

The server will automatically connect when started. Check the console for connection errors.

## Troubleshooting

### MySQL not in PATH
Add MySQL bin directory to Windows PATH:
- C:\Program Files\MySQL\MySQL Server 8.0\bin
- Or use full path: `"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"`

### Connection Refused
- Check MySQL service is running
- Verify port 3306 is not blocked
- Check firewall settings

### Access Denied
- Verify username and password in .env
- Check MySQL user permissions

### Database doesn't exist
- Run schema.sql to create database and tables


