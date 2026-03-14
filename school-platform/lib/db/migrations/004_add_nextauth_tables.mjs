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
 *   node lib/db/migrations/004_add_nextauth_tables.mjs
 */

import mysql from "mysql2/promise";

const SQL_ACCOUNTS_TABLE = `
  CREATE TABLE IF NOT EXISTS accounts (
    id VARCHAR(255) PRIMARY KEY,
    userId VARCHAR(255) NOT NULL,
    type VARCHAR(255) NOT NULL,
    provider VARCHAR(255) NOT NULL,
    providerAccountId VARCHAR(255) NOT NULL,
    refresh_token TEXT,
    access_token TEXT,
    expires_at INT,
    token_type VARCHAR(255),
    scope VARCHAR(255),
    id_token TEXT,
    session_state VARCHAR(255),
    INDEX idx_userId (userId),
    UNIQUE KEY unique_provider_account (provider, providerAccountId)
  );
`;

const SQL_SESSIONS_TABLE = `
  CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(255) PRIMARY KEY,
    sessionToken VARCHAR(255) UNIQUE NOT NULL,
    userId VARCHAR(255) NOT NULL,
    expires DATETIME NOT NULL,
    INDEX idx_sessionToken (sessionToken),
    INDEX idx_userId (userId)
  );
`;

const SQL_VERIFICATION_TOKENS_TABLE = `
  CREATE TABLE IF NOT EXISTS verification_tokens (
    identifier VARCHAR(255) NOT NULL,
    token VARCHAR(255) UNIQUE NOT NULL,
    expires DATETIME NOT NULL,
    PRIMARY KEY (identifier, token),
    INDEX idx_token (token)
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

    console.log("🔄 Running migration: 004_add_nextauth_tables");
    console.log("Creating NextAuth.js session tables...\n");

    // Create accounts table
    try {
      await pool.execute(SQL_ACCOUNTS_TABLE);
      console.log("✓ Created table: accounts");
      console.log("  - Supports OAuth provider integration");
      console.log("  - Indexes: userId, unique (provider, providerAccountId)");
    } catch (error) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("⊘ Table already exists: accounts");
      } else {
        throw error;
      }
    }

    // Create sessions table
    try {
      await pool.execute(SQL_SESSIONS_TABLE);
      console.log("\n✓ Created table: sessions");
      console.log("  - Manages user sessions with expiration");
      console.log("  - Indexes: sessionToken (unique), userId");
    } catch (error) {
      if (error.code === "ER_TABLE_EXISTS_ERROR") {
        console.log("\n⊘ Table already exists: sessions");
      } else {
        throw error;
      }
    }

    // Create verification_tokens table
    try {
      await pool.execute(SQL_VERIFICATION_TOKENS_TABLE);
      console.log("\n✓ Created table: verification_tokens");
      console.log("  - Handles email verification and password resets");
      console.log("  - Composite primary key: (identifier, token)");
      console.log("  - Index: token (unique)");
    } catch (error) {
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
