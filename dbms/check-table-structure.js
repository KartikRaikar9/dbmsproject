// Check Table Structure
const mysql = require('mysql2/promise');
require('dotenv').config();

async function checkStructure() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'showroom_service_db'
    });

    try {
        const tables = ['user_details', 'showroom', 'vehicle', 'service_center', 'service_booking', 'rental_service', 'referral', 'reminder'];
        
        for (const table of tables) {
            try {
                const [columns] = await connection.execute(`DESCRIBE ${table}`);
                console.log(`\n${table.toUpperCase()} columns:`);
                columns.forEach(col => {
                    console.log(`  - ${col.Field} (${col.Type})`);
                });
            } catch (e) {
                console.log(`\n${table}: Table not found`);
            }
        }
        
        await connection.end();
    } catch (error) {
        console.error('Error:', error.message);
        await connection.end();
    }
}

checkStructure();


