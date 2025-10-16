import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // SSL configuration (required for cloud databases like Aiven, PlanetScale)
    ssl:
        process.env.DB_SSL === "true"
            ? {
                  rejectUnauthorized: false, // Set to false for easier development
              }
            : undefined,
    // Connection timeout settings
    connectTimeout: 30000, // 30 seconds
});

export default pool;
