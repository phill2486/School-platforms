/**
 * Migration: 003_add_users_table
 * 
 * Creates the users table for the admin authentication system.
 * This table supports role-based access control with three roles:
 * - super_admin: Access to all schools and system settings
 * - school_admin: Access to their assigned school only
 * - editor: Content management within their assigned school
 * 
 * Features:
 * - Composite unique constraint for email per school
 * - Indexes for performance optimization (email, school_id, role)
 * - Foreign key to schools table with CASCADE delete
 * - Soft delete support via is_active flag
 * 
 * Usage:
 *   node lib/db/migrations/003_add_users_table.mjs
 */

import mysql from "mysql2/promise";

const SQL_USERS_TABLE = `
  CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    school_id VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'school_admin', 'editor') NOT NULL,
    name VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    UNIQUE KEY unique_school_email (school_id, email),
    INDEX idx_email (email),
    INDEX idx_school_id (school_id),
    INDEX idx_role (role)
  );
`;

async function runMigration() {
  let pool = null;
  
  try {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      throw new Error(
        "DATABASE_URL environment variable is not set. Check .env file."
      );
    }

    pool = mysql.createPool({
      uri: databaseUrl,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // Test connection
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    console.log("✓ Database connection successful\n");

    console.log("🔄 Running migration: 003_add_users_table");
    console.log("Creating users table...\n");

    try {
      await pool.execute(SQL_USERS_TABLE);
      console.log("✓ Created table: users");
      console.log("\nTable features:");
      console.log("  - Composite unique constraint: (school_id, email)");
      console.log("  - Indexes: email, school_id, role");
      console.log("  - Roles: super_admin, school_admin, editor");
      console.log("  - Foreign key: school_id -> schools(id) ON DELETE CASCADE");
    } catch (error) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("⊘ Table already exists: users");
      } else {
        throw error;
      }
    }

    console.log("\n✓ Migration completed successfully");
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("✗ Migration failed:", error);
    if (pool) {
      await pool.end();
    }
    process.exit(1);
  }
}

runMigration();
