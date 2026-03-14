/**
 * Unit Tests: NextAuth.js Session Tables
 * 
 * Tests the creation and structure of NextAuth.js session management tables:
 * - accounts: OAuth provider accounts
 * - sessions: User session management
 * - verification_tokens: Email verification and password reset
 * 
 * These tests verify:
 * - Table creation and structure
 * - Indexes and constraints
 * - Session expiration handling
 * - Token uniqueness
 */

import { getPool } from "../connection";
import { SQL_SCHEMA } from "../schema";

describe("NextAuth.js Session Tables", () => {
  let pool: any;

  beforeAll(async () => {
    pool = await getPool();
  });

  afterAll(async () => {
    if (pool) {
      await pool.end();
    }
  });

  describe("accounts table", () => {
    it("should create accounts table successfully", async () => {
      await pool.execute(SQL_SCHEMA.accounts);
      
      const [tables] = await pool.execute(
        "SHOW TABLES LIKE 'accounts'"
      );
      
      expect(tables.length).toBe(1);
    });

    it("should have correct columns", async () => {
      const [columns] = await pool.execute(
        "DESCRIBE accounts"
      );
      
      const columnNames = columns.map((col: any) => col.Field);
      
      expect(columnNames).toContain("id");
      expect(columnNames).toContain("userId");
      expect(columnNames).toContain("type");
      expect(columnNames).toContain("provider");
      expect(columnNames).toContain("providerAccountId");
      expect(columnNames).toContain("refresh_token");
      expect(columnNames).toContain("access_token");
      expect(columnNames).toContain("expires_at");
      expect(columnNames).toContain("token_type");
      expect(columnNames).toContain("scope");
      expect(columnNames).toContain("id_token");
      expect(columnNames).toContain("session_state");
    });

    it("should have proper indexes", async () => {
      const [indexes] = await pool.execute(
        "SHOW INDEX FROM accounts"
      );
      
      const indexNames = indexes.map((idx: any) => idx.Key_name);
      
      expect(indexNames).toContain("PRIMARY");
      expect(indexNames).toContain("idx_userId");
      expect(indexNames).toContain("unique_provider_account");
    });

    it("should enforce unique provider account constraint", async () => {
      const testAccount = {
        id: "test_account_1",
        userId: "test_user_1",
        type: "oauth",
        provider: "google",
        providerAccountId: "google_123",
      };

      // Insert first account
      await pool.execute(
        `INSERT INTO accounts (id, userId, type, provider, providerAccountId) 
         VALUES (?, ?, ?, ?, ?)`,
        [testAccount.id, testAccount.userId, testAccount.type, testAccount.provider, testAccount.providerAccountId]
      );

      // Try to insert duplicate provider account
      await expect(
        pool.execute(
          `INSERT INTO accounts (id, userId, type, provider, providerAccountId) 
           VALUES (?, ?, ?, ?, ?)`,
          ["test_account_2", testAccount.userId, testAccount.type, testAccount.provider, testAccount.providerAccountId]
        )
      ).rejects.toThrow();

      // Cleanup
      await pool.execute("DELETE FROM accounts WHERE id = ?", [testAccount.id]);
    });
  });

  describe("sessions table", () => {
    it("should create sessions table successfully", async () => {
      await pool.execute(SQL_SCHEMA.sessions);
      
      const [tables] = await pool.execute(
        "SHOW TABLES LIKE 'sessions'"
      );
      
      expect(tables.length).toBe(1);
    });

    it("should have correct columns", async () => {
      const [columns] = await pool.execute(
        "DESCRIBE sessions"
      );
      
      const columnNames = columns.map((col: any) => col.Field);
      
      expect(columnNames).toContain("id");
      expect(columnNames).toContain("sessionToken");
      expect(columnNames).toContain("userId");
      expect(columnNames).toContain("expires");
    });

    it("should have proper indexes", async () => {
      const [indexes] = await pool.execute(
        "SHOW INDEX FROM sessions"
      );
      
      const indexNames = indexes.map((idx: any) => idx.Key_name);
      
      expect(indexNames).toContain("PRIMARY");
      expect(indexNames).toContain("sessionToken");
      expect(indexNames).toContain("idx_userId");
    });

    it("should enforce unique sessionToken constraint", async () => {
      const sessionToken = `session_${Date.now()}`;
      const testSession = {
        id: "test_session_1",
        sessionToken,
        userId: "test_user_1",
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      };

      // Insert first session
      await pool.execute(
        `INSERT INTO sessions (id, sessionToken, userId, expires) 
         VALUES (?, ?, ?, ?)`,
        [testSession.id, testSession.sessionToken, testSession.userId, testSession.expires]
      );

      // Try to insert duplicate sessionToken
      await expect(
        pool.execute(
          `INSERT INTO sessions (id, sessionToken, userId, expires) 
           VALUES (?, ?, ?, ?)`,
          ["test_session_2", testSession.sessionToken, "test_user_2", testSession.expires]
        )
      ).rejects.toThrow();

      // Cleanup
      await pool.execute("DELETE FROM sessions WHERE id = ?", [testSession.id]);
    });

    it("should handle session expiration dates", async () => {
      const sessionToken = `session_${Date.now()}`;
      const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
      const testSession = {
        id: "test_session_exp",
        sessionToken,
        userId: "test_user_1",
        expires: futureDate,
      };

      await pool.execute(
        `INSERT INTO sessions (id, sessionToken, userId, expires) 
         VALUES (?, ?, ?, ?)`,
        [testSession.id, testSession.sessionToken, testSession.userId, testSession.expires]
      );

      const [rows] = await pool.execute(
        "SELECT * FROM sessions WHERE id = ?",
        [testSession.id]
      );

      expect(rows.length).toBe(1);
      expect(new Date(rows[0].expires).getTime()).toBeGreaterThan(Date.now());

      // Cleanup
      await pool.execute("DELETE FROM sessions WHERE id = ?", [testSession.id]);
    });
  });

  describe("verification_tokens table", () => {
    it("should create verification_tokens table successfully", async () => {
      await pool.execute(SQL_SCHEMA.verification_tokens);
      
      const [tables] = await pool.execute(
        "SHOW TABLES LIKE 'verification_tokens'"
      );
      
      expect(tables.length).toBe(1);
    });

    it("should have correct columns", async () => {
      const [columns] = await pool.execute(
        "DESCRIBE verification_tokens"
      );
      
      const columnNames = columns.map((col: any) => col.Field);
      
      expect(columnNames).toContain("identifier");
      expect(columnNames).toContain("token");
      expect(columnNames).toContain("expires");
    });

    it("should have proper indexes", async () => {
      const [indexes] = await pool.execute(
        "SHOW INDEX FROM verification_tokens"
      );
      
      const indexNames = indexes.map((idx: any) => idx.Key_name);
      
      expect(indexNames).toContain("PRIMARY");
      expect(indexNames).toContain("token");
    });

    it("should enforce composite primary key", async () => {
      const token = `token_${Date.now()}`;
      const testToken = {
        identifier: "test@example.com",
        token,
        expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
      };

      // Insert first token
      await pool.execute(
        `INSERT INTO verification_tokens (identifier, token, expires) 
         VALUES (?, ?, ?)`,
        [testToken.identifier, testToken.token, testToken.expires]
      );

      // Try to insert duplicate (identifier, token) pair
      await expect(
        pool.execute(
          `INSERT INTO verification_tokens (identifier, token, expires) 
           VALUES (?, ?, ?)`,
          [testToken.identifier, testToken.token, new Date(Date.now() + 120 * 60 * 1000)]
        )
      ).rejects.toThrow();

      // Cleanup
      await pool.execute(
        "DELETE FROM verification_tokens WHERE identifier = ? AND token = ?",
        [testToken.identifier, testToken.token]
      );
    });

    it("should enforce unique token constraint", async () => {
      const token = `token_unique_${Date.now()}`;
      const testToken = {
        identifier: "test1@example.com",
        token,
        expires: new Date(Date.now() + 60 * 60 * 1000),
      };

      // Insert first token
      await pool.execute(
        `INSERT INTO verification_tokens (identifier, token, expires) 
         VALUES (?, ?, ?)`,
        [testToken.identifier, testToken.token, testToken.expires]
      );

      // Try to insert same token with different identifier
      await expect(
        pool.execute(
          `INSERT INTO verification_tokens (identifier, token, expires) 
           VALUES (?, ?, ?)`,
          ["test2@example.com", testToken.token, testToken.expires]
        )
      ).rejects.toThrow();

      // Cleanup
      await pool.execute(
        "DELETE FROM verification_tokens WHERE token = ?",
        [testToken.token]
      );
    });

    it("should handle token expiration dates", async () => {
      const token = `token_exp_${Date.now()}`;
      const futureDate = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
      const testToken = {
        identifier: "test@example.com",
        token,
        expires: futureDate,
      };

      await pool.execute(
        `INSERT INTO verification_tokens (identifier, token, expires) 
         VALUES (?, ?, ?)`,
        [testToken.identifier, testToken.token, testToken.expires]
      );

      const [rows] = await pool.execute(
        "SELECT * FROM verification_tokens WHERE token = ?",
        [testToken.token]
      );

      expect(rows.length).toBe(1);
      expect(new Date(rows[0].expires).getTime()).toBeGreaterThan(Date.now());

      // Cleanup
      await pool.execute(
        "DELETE FROM verification_tokens WHERE token = ?",
        [testToken.token]
      );
    });
  });

  describe("session cleanup functionality", () => {
    it("should be able to delete expired sessions", async () => {
      const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago
      const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours future
      
      const expiredSession = {
        id: "expired_session",
        sessionToken: `expired_${Date.now()}`,
        userId: "test_user_1",
        expires: pastDate,
      };

      const activeSession = {
        id: "active_session",
        sessionToken: `active_${Date.now()}`,
        userId: "test_user_2",
        expires: futureDate,
      };

      // Insert both sessions
      await pool.execute(
        `INSERT INTO sessions (id, sessionToken, userId, expires) VALUES (?, ?, ?, ?)`,
        [expiredSession.id, expiredSession.sessionToken, expiredSession.userId, expiredSession.expires]
      );
      await pool.execute(
        `INSERT INTO sessions (id, sessionToken, userId, expires) VALUES (?, ?, ?, ?)`,
        [activeSession.id, activeSession.sessionToken, activeSession.userId, activeSession.expires]
      );

      // Delete expired sessions
      await pool.execute(
        "DELETE FROM sessions WHERE expires < NOW()"
      );

      // Verify expired session is deleted
      const [expiredRows] = await pool.execute(
        "SELECT * FROM sessions WHERE id = ?",
        [expiredSession.id]
      );
      expect(expiredRows.length).toBe(0);

      // Verify active session still exists
      const [activeRows] = await pool.execute(
        "SELECT * FROM sessions WHERE id = ?",
        [activeSession.id]
      );
      expect(activeRows.length).toBe(1);

      // Cleanup
      await pool.execute("DELETE FROM sessions WHERE id = ?", [activeSession.id]);
    });

    it("should be able to delete expired verification tokens", async () => {
      const pastDate = new Date(Date.now() - 60 * 60 * 1000); // 1 hour ago
      const futureDate = new Date(Date.now() + 60 * 60 * 1000); // 1 hour future
      
      const expiredToken = {
        identifier: "expired@example.com",
        token: `expired_token_${Date.now()}`,
        expires: pastDate,
      };

      const activeToken = {
        identifier: "active@example.com",
        token: `active_token_${Date.now()}`,
        expires: futureDate,
      };

      // Insert both tokens
      await pool.execute(
        `INSERT INTO verification_tokens (identifier, token, expires) VALUES (?, ?, ?)`,
        [expiredToken.identifier, expiredToken.token, expiredToken.expires]
      );
      await pool.execute(
        `INSERT INTO verification_tokens (identifier, token, expires) VALUES (?, ?, ?)`,
        [activeToken.identifier, activeToken.token, activeToken.expires]
      );

      // Delete expired tokens
      await pool.execute(
        "DELETE FROM verification_tokens WHERE expires < NOW()"
      );

      // Verify expired token is deleted
      const [expiredRows] = await pool.execute(
        "SELECT * FROM verification_tokens WHERE token = ?",
        [expiredToken.token]
      );
      expect(expiredRows.length).toBe(0);

      // Verify active token still exists
      const [activeRows] = await pool.execute(
        "SELECT * FROM verification_tokens WHERE token = ?",
        [activeToken.token]
      );
      expect(activeRows.length).toBe(1);

      // Cleanup
      await pool.execute("DELETE FROM verification_tokens WHERE token = ?", [activeToken.token]);
    });
  });
});
