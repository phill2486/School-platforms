/**
 * Migration: 001_initial_schema
 * 
 * Creates all database tables for the multi-school platform.
 * Run this migration to initialize the database schema.
 * 
 * Usage:
 *   npx ts-node lib/db/migrations/001_initial_schema.ts
 */

import { getPool } from "../connection";
import { SQL_SCHEMA } from "../schema";

async function runMigration() {
  try {
    const pool = await getPool();

    console.log("🔄 Running migration: 001_initial_schema");
    console.log("Creating database tables...\n");

    // Create tables in order (respecting foreign key dependencies)
    const tables = [
      "themes",
      "schools",
      "programs",
      "events",
      "gallery",
      "pages",
      "contacts",
      "admins",
    ];

    for (const table of tables) {
      const sql = SQL_SCHEMA[table as keyof typeof SQL_SCHEMA];
      if (!sql) {
        console.warn(`⚠️  No schema found for table: ${table}`);
        continue;
      }

      try {
        await pool.execute(sql);
        console.log(`✓ Created table: ${table}`);
      } catch (error: any) {
        if (error.code === "ER_TABLE_EXISTS_ERROR") {
          console.log(`⊘ Table already exists: ${table}`);
        } else {
          throw error;
        }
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
