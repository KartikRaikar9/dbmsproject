// Manual Password Test Script
const mysql = require('mysql2/promise');

// Test different password variations
const passwords = [
    'kartik@04',
    'kartik@040305',
    'Kartik@04',
    'KARTIK@04'
];

async function testPassword(pwd) {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: pwd,
            database: 'showroom_service_db'
        });
        await connection.end();
        return { success: true, password: pwd };
    } catch (error) {
        return { success: false, password: pwd, error: error.message };
    }
}

async function testAll() {
    console.log('Testing different password variations...\n');
    
    for (const pwd of passwords) {
        console.log(`Testing: ${pwd.replace(/./g, '*')}...`);
        const result = await testPassword(pwd);
        if (result.success) {
            console.log(`✅ SUCCESS! Password is: ${pwd}\n`);
            return pwd;
        } else {
            console.log(`❌ Failed: ${result.error}\n`);
        }
    }
    return null;
}

testAll().then(workingPassword => {
    if (workingPassword) {
        console.log('========================================');
        console.log(`Working password found: ${workingPassword}`);
        console.log('Update your .env file with this password.');
        console.log('========================================');
    } else {
        console.log('========================================');
        console.log('None of the tested passwords worked.');
        console.log('Please verify your password in MySQL Workbench.');
        console.log('========================================');
    }
});


