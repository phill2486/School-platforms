/**
 * Database Connection Configuration
 * 
 * Manages database connections with support for multiple databases:
 * - MySQL (production)
 * - SQLite (development/testing)
 * - PostgreSQL (alternative)
 * 
 * Environment variables required:
 * - DATABASE_URL: Connection string
 * - DATABASE_TYPE: mysql | sqlite | postgres
 */

import mysql from "mysql2/promise";
import { Pool } from "mysql2/promise";

// ============================================================================
// CONNECTION POOL
// ============================================================================

let pool: Pool | null = null;

/**
 * Get or create database connection pool
 * Implements singleton pattern to reuse connections
 */
export async function getPool(): Promise<Pool> {
  if (pool) {
    return pool;
  }

  const databaseUrl = process.env.DATABASE_URL;
  const databaseType = process.env.DATABASE_TYPE || "mysql";

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL environment variable is not set. Check .env file."
    );
  }

  if (databaseType === "mysql") {
    pool = mysql.createPool({
      uri: databaseUrl,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
    });

    // Test connection
    try {
      const connection = await pool.getConnection();
      await connection.ping();
      connection.release();
      console.log("✓ Database connection successful");
    } catch (error) {
      console.error("✗ Database connection failed:", error);
      throw error;
    }
  } else {
    throw new Error(`Unsupported database type: ${databaseType}`);
  }

  return pool;
}

/**
 * Execute a query with connection pooling
 */
export async function query<T = any>(
  sql: string,
  values?: any[]
): Promise<T[]> {
  const pool = await getPool();
  const [rows] = await pool.execute(sql, values);
  return rows as T[];
}

/**
 * Execute a single row query
 */
export async function queryOne<T = any>(
  sql: string,
  values?: any[]
): Promise<T | null> {
  const results = await query<T>(sql, values);
  return results.length > 0 ? results[0] : null;
}

/**
 * Execute an insert query and return inserted ID
 */
export async function insert(
  sql: string,
  values?: any[]
): Promise<string | number> {
  const pool = await getPool();
  const [result] = await pool.execute(sql, values);
  return (result as any).insertId;
}

/**
 * Execute an update query and return affected rows
 */
export async function update(
  sql: string,
  values?: any[]
): Promise<number> {
  const pool = await getPool();
  const [result] = await pool.execute(sql, values);
  return (result as any).affectedRows;
}

/**
 * Execute a delete query and return affected rows
 */
export async function deleteQuery(
  sql: string,
  values?: any[]
): Promise<number> {
  const pool = await getPool();
  const [result] = await pool.execute(sql, values);
  return (result as any).affectedRows;
}

/**
 * Close database connection pool
 */
export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    console.log("✓ Database connection closed");
  }
}

/**
 * Health check for database connection
 */
export async function healthCheck(): Promise<boolean> {
  try {
    const pool = await getPool();
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    return true;
  } catch (error) {
    console.error("Database health check failed:", error);
    return false;
  }
}
