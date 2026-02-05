const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

(async () => {
  try {
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'kartik@040305',
      database: process.env.DB_NAME || undefined
    });

    console.log('Connected to MySQL successfully.');
    const [rows] = await conn.query('SELECT VERSION() as version');
    console.log('MySQL version:', rows[0].version);
    await conn.end();
  } catch (err) {
    console.error('Connection failed:', err.message);
    process.exit(1);
  }
})();
