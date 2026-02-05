# How to Import Schema When Database/Tables Already Exist

## Problem
If you try to run `schema.sql` when tables already exist, you'll get errors like:
- "Table 'User_Details' already exists"
- "Duplicate key name 'idx_user_contact'"

## Solutions

### Option 1: Use the Safe Schema (Recommended)
Use `schema_with_if_exists.sql` which uses `IF NOT EXISTS`:

```sql
-- In MySQL Workbench or command line:
SOURCE database/schema_with_if_exists.sql;
```

Or:
```powershell
Get-Content database/schema_with_if_exists.sql | mysql -u root -p showroom_db
```

### Option 2: Drop and Recreate (Fresh Start)
**WARNING: This deletes all existing data!**

```sql
-- Run reset_database.sql first
SOURCE database/reset_database.sql;

-- Then run the original schema
SOURCE database/schema.sql;
```

Or manually:
```sql
USE showroom_db;
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS Reminder, Coupons, Referral, Rental_Service, 
                     Service_Booking, Owned_Vehicles, Vehicle, 
                     Service_Center, Showroom, User_Details;
SET FOREIGN_KEY_CHECKS = 1;
-- Then run schema.sql
```

### Option 3: Drop Specific Tables
If you only want to recreate specific tables:

```sql
USE showroom_db;
DROP TABLE IF EXISTS Reminder;
DROP TABLE IF EXISTS Coupons;
-- etc...
-- Then run schema.sql
```

### Option 4: Use MySQL Workbench
1. Open MySQL Workbench
2. Connect to your server
3. Select `showroom_db` database
4. Go to **Server** → **Data Import**
5. Select **Import from Self-Contained File**
6. Choose `schema_with_if_exists.sql`
7. Select `showroom_db` as default target schema
8. Click **Start Import**

### Option 5: Command Line (PowerShell)
```powershell
# If tables don't exist yet:
Get-Content database/schema.sql | mysql -u root -p showroom_db

# If tables might exist (safe):
Get-Content database/schema_with_if_exists.sql | mysql -u root -p showroom_db

# To reset everything first:
Get-Content database/reset_database.sql | mysql -u root -p showroom_db
Get-Content database/schema.sql | mysql -u root -p showroom_db
```

## Quick Commands

### Check if tables exist:
```sql
USE showroom_db;
SHOW TABLES;
```

### Check table structure:
```sql
DESCRIBE User_Details;
```

### Count records:
```sql
SELECT COUNT(*) FROM User_Details;
```

## Recommended Approach

1. **First time setup**: Use `schema.sql`
2. **If tables already exist**: Use `schema_with_if_exists.sql`
3. **Want fresh start**: Use `reset_database.sql` then `schema.sql`

## Notes

- `schema_with_if_exists.sql` won't recreate indexes if they exist
- If you modify table structure, you may need to drop and recreate
- Always backup your data before dropping tables!


