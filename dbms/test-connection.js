// Test MySQL Connection Script
const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
    console.log('========================================');
    console.log('Testing MySQL Connection...');
    console.log('========================================\n');

    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'showroom_db',
    };

    console.log('Connection Configuration:');
    console.log(`  Host: ${config.host}`);
    console.log(`  User: ${config.user}`);
    console.log(`  Database: ${config.database}`);
    console.log(`  Password: ${config.password ? '***' : '(empty)'}\n`);

    try {
        const connection = await mysql.createConnection(config);
        console.log('✅ Connection successful!\n');

        // Test query
        const [rows] = await connection.execute('SELECT DATABASE() as current_db, VERSION() as version');
        console.log('Database Info:');
        console.log(`  Current Database: ${rows[0].current_db}`);
        console.log(`  MySQL Version: ${rows[0].version}\n`);

        // Check if tables exist
        const [tables] = await connection.execute('SHOW TABLES');
        console.log(`Tables found: ${tables.length}`);
        if (tables.length > 0) {
            console.log('Existing tables:');
            tables.forEach(table => {
                const tableName = Object.values(table)[0];
                console.log(`  - ${tableName}`);
            });
        } else {
            console.log('  No tables found. You need to import the schema.');
        }

        await connection.end();
        console.log('\n✅ Connection test completed successfully!');
        return true;
    } catch (error) {
        console.error('\n❌ Connection failed!');
        console.error('Error:', error.message);
        console.error('\nTroubleshooting:');
        console.error('  1. Check if MySQL service is running');
        console.error('  2. Verify credentials in .env file');
        console.error('  3. Ensure database exists (CREATE DATABASE showroom_db;)');
        console.error('  4. Check if host is correct (localhost vs localhost1)');
        return false;
    }
}

testConnection();


