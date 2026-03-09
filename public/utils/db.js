const mysql = require("mysql2");
const path = require('path');
const dotenv = require('dotenv');

// Always load variables from project root .env file.
dotenv.config({ path: path.join(__dirname, '../../.env') });

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'BMIDB'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to database');
    }
});

module.exports = db;
