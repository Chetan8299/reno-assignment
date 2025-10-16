import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { initializeDatabase } from "@/lib/initDb";

// Initialize database on first request
let dbInitialized = false;
async function ensureDbInitialized() {
    if (!dbInitialized) {
        await initializeDatabase();
        dbInitialized = true;
    }
}

// GET: Fetch all schools
export async function GET() {
    await ensureDbInitialized();
    try {
        const [rows] = await pool.query(
            "SELECT * FROM schools ORDER BY id DESC"
        );
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch schools" },
            { status: 500 }
        );
    }
}

// POST: Add new school
export async function POST(request) {
    await ensureDbInitialized();

    try {
        const body = await request.json();
        const { name, address, city, state, contact, email_id, image } = body;

        // Validation
        if (!name || !address || !city || !state) {
            return NextResponse.json(
                { success: false, error: "Required fields are missing" },
                { status: 400 }
            );
        }

        // Insert into database
        const [result] = await pool.query(
            "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
            [name, address, city, state, contact, email_id, image]
        );

        return NextResponse.json({
            success: true,
            data: { id: result.insertId, ...body },
        });
    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to add school" },
            { status: 500 }
        );
    }
}
