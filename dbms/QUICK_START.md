# Quick Start Guide - MySQL 8 Setup

## Prerequisites Check
- [x] Node.js installed ✓
- [ ] MySQL 8 installed and running
- [ ] Database created
- [ ] Schema imported

## Step-by-Step Setup

### 1. Setup MySQL Database

**Option A: Using MySQL Workbench (Recommended)**
1. Open MySQL Workbench
2. Connect to your MySQL server (localhost, root user)
3. Open and execute `database/schema.sql`
4. (Optional) Open and execute `database/sample_data.sql`

**Option B: Using Command Line**
```powershell
# If MySQL is in your PATH:
mysql -u root -p
# Then in MySQL:
CREATE DATABASE showroom_db;
USE showroom_db;
SOURCE database/schema.sql;
SOURCE database/sample_data.sql;
EXIT;
```

### 2. Create .env File

Create a `.env` file in the project root with:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_root_password
DB_NAME=showroom_db
PORT=3000
JWT_SECRET=showroom-secret-key-2024
```

**Important:** Replace `your_mysql_root_password` with your actual MySQL root password!

### 3. Start the Server

**Option A: Using PowerShell Script**
```powershell
.\start-server.ps1
```

**Option B: Using npm directly**
```powershell
cmd /c npm start
```

**Option C: Development mode (auto-reload)**
```powershell
cmd /c npm run dev
```

### 4. Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Verify Node.js is installed: `node --version`
- Check for errors in console

### Database connection error
- Verify MySQL service is running
- Check MySQL credentials in `.env` file
- Ensure database `showroom_db` exists
- Verify schema is imported

### "Cannot find module" error
- Run: `cmd /c npm install`

### MySQL not found
- Add MySQL to PATH, or use full path
- Or use MySQL Workbench GUI instead

## Testing the Setup

1. **Check Server**: Visit http://localhost:3000
2. **Check Database**: Try registering a new user
3. **Check API**: Visit http://localhost:3000/api/showrooms

## Default Sample Data

If you imported `sample_data.sql`, you can test with:
- Users with contacts: 9876543210, 9876543211, etc.
- Note: You'll need to register/login with password

## Next Steps

1. ✅ Database setup complete
2. ✅ Server running
3. ✅ Open http://localhost:3000
4. ✅ Register a new account
5. ✅ Explore the features!


