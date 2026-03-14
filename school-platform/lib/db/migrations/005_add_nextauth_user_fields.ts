/**
 * Migration: 005_add_nextauth_user_fields
 * 
 * Adds NextAuth.js compatible fields to the users table:
 * - emailVerified: DATETIME for email verification timestamp
 * - image: VARCHAR for user profile image URL
 * 
 * These fields are required for NextAuth.js database adapter compatibility.
 * 
 * Usage:
 *   npx ts-node lib/db/migrations/005_add_nextauth_user_fields.ts
 */

import { getPool } from "../connection.js";

async function runMigration() {
  try {
    const pool = await getPool();

    console.log("🔄 Running migration: 005_add_nextauth_user_fields");
    console.log("Adding NextAuth.js compatible fields to users table...\n");

    // Add emailVerified field
    try {
      await pool.execute(`
        ALTER TABLE users 
        ADD COLUMN emailVerified DATETIME NULL AFTER email
      `);
      console.log("✓ Added column: emailVerified (DATETIME)");
    } catch (error: any) {
      if (error.code === "ER_DUP_FIELDNAME") {
        console.log("⊘ Column already exists: emailVerified");
      } else {
        throw error;
      }
    }

    // Add image field
    try {
      await pool.execute(`
        ALTER TABLE users 
        ADD COLUMN image VARCHAR(255) NULL AFTER name
      `);
      console.log("✓ Added column: image (VARCHAR(255))");
    } catch (error: any) {
      if (error.code === "ER_DUP_FIELDNAME") {
        console.log("⊘ Column already exists: image");
      } else {
        throw error;
      }
    }

    console.log("\n✓ Migration completed successfully");
    console.log("\nNextAuth.js compatibility fields added:");
    console.log("  - emailVerified: For email verification timestamps");
    console.log("  - image: For user profile images");
    
    process.exit(0);
  } catch (error) {
    console.error("✗ Migration failed:", error);
    process.exit(1);
  }
}

runMigration();