// Import Sample Data Script
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function importSampleData() {
    console.log('========================================');
    console.log('Importing Sample Data...');
    console.log('========================================\n');

    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'showroom_service_db',
        multipleStatements: true
    };

    try {
        const connection = await mysql.createConnection(config);
        console.log('✅ Connected to database:', config.database, '\n');

        // Read the sample_data.sql file
        const sqlFile = path.join(__dirname, 'database', 'sample_data.sql');
        let sql = fs.readFileSync(sqlFile, 'utf8');

        // Replace database name if needed
        sql = sql.replace(/USE showroom_db;/gi, `USE ${config.database};`);

        console.log('Executing INSERT statements...\n');

        // Execute the entire SQL file
        try {
            await connection.query(sql);
            console.log('✅ SQL file executed successfully!\n');
        } catch (error) {
            // If bulk insert fails, try individual statements
            console.log('Bulk insert failed, trying individual statements...\n');
            
            const statements = sql
                .split(';')
                .map(s => s.trim())
                .filter(s => {
                    const trimmed = s.trim();
                    return trimmed.length > 10 && 
                           !trimmed.startsWith('--') && 
                           !trimmed.toUpperCase().startsWith('USE');
                });

            for (let i = 0; i < statements.length; i++) {
                const stmt = statements[i];
                if (stmt && stmt.length > 10) {
                    try {
                        await connection.query(stmt + ';');
                        process.stdout.write('.');
                    } catch (err) {
                        // Ignore duplicate key errors
                        if (!err.message.includes('Duplicate entry') && 
                            !err.message.includes('already exists') &&
                            !err.message.includes('Unknown column')) {
                            console.log(`\nWarning on statement ${i + 1}: ${err.message.substring(0, 80)}`);
                        }
                    }
                }
            }
            console.log('\n');
        }

        // Verify data was inserted
        console.log('\nVerifying inserted data...\n');
        
        const tables = [
            { name: 'User_Details', query: 'SELECT COUNT(*) as count FROM user_details' },
            { name: 'Showroom', query: 'SELECT COUNT(*) as count FROM showroom' },
            { name: 'Vehicle', query: 'SELECT COUNT(*) as count FROM vehicle' },
            { name: 'Service_Center', query: 'SELECT COUNT(*) as count FROM service_center' },
            { name: 'Service_Booking', query: 'SELECT COUNT(*) as count FROM service_booking' },
            { name: 'Rental_Service', query: 'SELECT COUNT(*) as count FROM rental_service' },
            { name: 'Referral', query: 'SELECT COUNT(*) as count FROM referral' },
            { name: 'Reminder', query: 'SELECT COUNT(*) as count FROM reminder' },
            { name: 'Owned_Vehicles', query: 'SELECT COUNT(*) as count FROM owned_vehicles' },
            { name: 'Coupons', query: 'SELECT COUNT(*) as count FROM coupons' }
        ];

        for (const table of tables) {
            try {
                const [rows] = await connection.execute(table.query);
                console.log(`  ${table.name.padEnd(20)}: ${rows[0].count} records`);
            } catch (err) {
                console.log(`  ${table.name.padEnd(20)}: Table not found or error`);
            }
        }

        await connection.end();
        console.log('\n✅ Sample data import completed!');
        return true;
    } catch (error) {
        console.error('\n❌ Import failed!');
        console.error('Error:', error.message);
        return false;
    }
}

importSampleData();
