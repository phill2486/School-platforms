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
 *   npx ts-node lib/db/migrations/003_add_users_table.ts
 */

import { getPool } from "../connection";
import { SQL_SCHEMA } from "../schema";

async function runMigration() {
  try {
    const pool = await getPool();

    console.log("🔄 Running migration: 003_add_users_table");
    console.log("Creating users table...\n");

    // Create users table
    const sql = SQL_SCHEMA.users;
    if (!sql) {
      throw new Error("Users table schema not found in SQL_SCHEMA");
    }

    try {
      await pool.execute(sql);
      console.log("✓ Created table: users");
      console.log("\nTable features:");
      console.log("  - Composite unique constraint: (school_id, email)");
      console.log("  - Indexes: email, school_id, role");
      console.log("  - Roles: super_admin, school_admin, editor");
      console.log("  - Foreign key: school_id -> schools(id) ON DELETE CASCADE");
    } catch (error: any) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("⊘ Table already exists: users");
      } else {
        throw error;
      }
    }

    console.log("\n✓ Migration completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("✗ Migration failed:", error);
    process.exit(1);
  }
}

runMigration();
