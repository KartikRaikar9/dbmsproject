// Setup Passwords for Existing Users
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function setupPasswords() {
    console.log('========================================');
    console.log('Setting up passwords for existing users...');
    console.log('========================================\n');

    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'showroom_service_db'
    });

    try {
        // Add Password_Hash column if it doesn't exist
        try {
            await connection.execute('ALTER TABLE user_details ADD COLUMN Password_Hash VARCHAR(255)');
            console.log('✅ Added Password_Hash column\n');
        } catch (e) {
            if (e.message.includes('Duplicate column')) {
                console.log('✅ Password_Hash column already exists\n');
            } else {
                console.log('⚠ Column creation: ' + e.message + '\n');
            }
        }

        // Get all users
        const [users] = await connection.execute('SELECT UserID, Name, Contact FROM user_details');

        if (users.length === 0) {
            console.log('No users found in database.');
            await connection.end();
            return;
        }

        console.log(`Found ${users.length} users. Setting default password: "password123"\n`);

        const defaultPassword = 'password123';
        const hashedPassword = await bcrypt.hash(defaultPassword, 10);

        let updated = 0;
        for (const user of users) {
            try {
                await connection.execute(
                    'UPDATE user_details SET Password_Hash = ? WHERE UserID = ?',
                    [hashedPassword, user.UserID]
                );
                console.log(`✅ Set password for: ${user.Name} (${user.Contact})`);
                updated++;
            } catch (e) {
                console.log(`⚠ Failed for ${user.Name}: ${e.message}`);
            }
        }

        console.log(`\n✅ Updated ${updated} users with password: "password123"`);
        console.log('\nYou can now login with:');
        users.forEach(u => {
            console.log(`  Contact: ${u.Contact}, Password: password123`);
        });

        await connection.end();
    } catch (error) {
        console.error('\n❌ Error:', error.message);
        await connection.end();
    }
}

setupPasswords();


