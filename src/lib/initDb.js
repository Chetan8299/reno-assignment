import pool from "./db.js";

// Initialize database - create tables if they don't exist
export async function initializeDatabase() {
    try {
        const createTableSQL = `
            CREATE TABLE IF NOT EXISTS schools (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name TEXT NOT NULL,
                address TEXT NOT NULL,
                city TEXT NOT NULL,
                state TEXT NOT NULL,
                contact VARCHAR(20),
                image TEXT,
                email_id TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;

        await pool.query(createTableSQL);
        console.log("✅ Database initialized: schools table ready");
        return true;
    } catch (error) {
        console.error("❌ Database initialization error:", error.message);
        return false;
    }
}
