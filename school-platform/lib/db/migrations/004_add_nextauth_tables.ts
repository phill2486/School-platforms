/**
 * Migration: 004_add_nextauth_tables
 * 
 * Creates the NextAuth.js session management tables for the admin authentication system.
 * These tables work alongside the users table to provide complete authentication infrastructure.
 * 
 * Tables created:
 * - accounts: OAuth provider accounts (for future OAuth integration)
 * - sessions: User session management with expiration
 * - verification_tokens: Email verification and password reset tokens
 * 
 * Features:
 * - Proper indexes for performance (userId, sessionToken, token)
 * - Unique constraints for tokens and provider accounts
 * - Session expiration support
 * - Compatible with NextAuth.js MySQL adapter
 * 
 * Usage:
 *   npx ts-node lib/db/migrations/004_add_nextauth_tables.ts
 */

import { getPool } from "../connection";
import { SQL_SCHEMA } from "../schema";

async function runMigration() {
  try {
    const pool = await getPool();

    console.log("🔄 Running migration: 004_add_nextauth_tables");
    console.log("Creating NextAuth.js session tables...\n");

    // Create accounts table
    try {
      await pool.execute(SQL_SCHEMA.accounts);
      console.log("✓ Created table: accounts");
      console.log("  - Supports OAuth provider integration");
      console.log("  - Indexes: userId, unique (provider, providerAccountId)");
    } catch (error: any) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("⊘ Table already exists: accounts");
      } else {
        throw error;
      }
    }

    // Create sessions table
    try {
      await pool.execute(SQL_SCHEMA.sessions);
      console.log("\n✓ Created table: sessions");
      console.log("  - Manages user sessions with expiration");
      console.log("  - Indexes: sessionToken (unique), userId");
    } catch (error: any) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("\n⊘ Table already exists: sessions");
      } else {
        throw error;
      }
    }

    // Create verification_tokens table
    try {
      await pool.execute(SQL_SCHEMA.verification_tokens);
      console.log("\n✓ Created table: verification_tokens");
      console.log("  - Handles email verification and password resets");
      console.log("  - Composite primary key: (identifier, token)");
      console.log("  - Index: token (unique)");
    } catch (error: any) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("\n⊘ Table already exists: verification_tokens");
      } else {
        throw error;
      }
    }

    console.log("\n✓ Migration completed successfully");
    console.log("\nNextAuth.js session infrastructure is ready!");
    console.log("These tables support:");
    console.log("  - Database session management");
    console.log("  - OAuth provider integration (future)");
    console.log("  - Email verification");
    console.log("  - Password reset tokens");
    
    process.exit(0);
  } catch (error) {
    console.error("✗ Migration failed:", error);
    process.exit(1);
  }
}

runMigration();
