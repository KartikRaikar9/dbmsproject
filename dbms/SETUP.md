# Quick Setup Guide

## Prerequisites Check
- [ ] Node.js installed (v14+)
- [ ] MySQL installed and running
- [ ] npm installed

## Step-by-Step Setup

### 1. Install Node Modules
```bash
npm install
```

### 2. Setup MySQL Database

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE showroom_db;
```

Then import the schema:
```bash
mysql -u root -p showroom_db < database/schema.sql
```

For sample data (optional):
```bash
mysql -u root -p showroom_db < database/sample_data.sql
```

### 3. Configure Environment

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=showroom_db
PORT=3000
JWT_SECRET=your-secret-key-change-this
```

### 4. Start the Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### 5. Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## Testing with Sample Data

If you imported the sample data, you can login with:
- **Contact**: 9876543210
- **Password**: (you'll need to set a password or use the registration)

Or register a new account.

## Troubleshooting

### Database Connection Error
- Check MySQL is running
- Verify database credentials in `.env`
- Ensure database `showroom_db` exists

### Port Already in Use
- Change PORT in `.env` file
- Or stop the process using port 3000

### Module Not Found
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`

### Upload Directory Error
- Ensure `uploads/` directory exists in project root
- Check write permissions

## Default Sample Users

After importing sample_data.sql, you can test with:
- User: Rajesh Kumar (Contact: 9876543210)
- User: Priya Sharma (Contact: 9876543211)

Note: You'll need to register/login with password or use the API directly.




