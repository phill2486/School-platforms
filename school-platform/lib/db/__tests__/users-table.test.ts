/**
 * Users Table Tests
 * 
 * Tests for the users table schema, validation, and repository functions.
 * Validates Requirements 1.1, 1.2, 1.5 from the admin-authentication-system spec.
 */

import { describe, it, expect, beforeAll, afterAll } from "@jest/globals";
import { UserRepository } from "../repositories";
import { CreateUserSchema, UserRoleSchema } from "../validation";
import { getPool, closePool } from "../connection";

describe("Users Table Implementation", () => {
  beforeAll(async () => {
    // Ensure database connection is available
    await getPool();
  });

  afterAll(async () => {
    // Clean up test data and close connection
    await closePool();
  });

  describe("Schema Validation", () => {
    it("should validate user roles correctly", () => {
      // Valid roles
      expect(() => UserRoleSchema.parse("super_admin")).not.toThrow();
      expect(() => UserRoleSchema.parse("school_admin")).not.toThrow();
      expect(() => UserRoleSchema.parse("editor")).not.toThrow();

      // Invalid roles
      expect(() => UserRoleSchema.parse("admin")).toThrow();
      expect(() => UserRoleSchema.parse("viewer")).toThrow();
      expect(() => UserRoleSchema.parse("invalid")).toThrow();
    });

    it("should validate password requirements", () => {
      const validUser = {
        school_id: "school1",
        email: "test@example.com",
        password: "Test1234",
        role: "editor" as const,
        name: "Test User",
        is_active: true,
      };

      // Valid password
      expect(() => CreateUserSchema.parse(validUser)).not.toThrow();

      // Too short
      expect(() =>
        CreateUserSchema.parse({ ...validUser, password: "Test12" })
      ).toThrow();

      // No uppercase
      expect(() =>
        CreateUserSchema.parse({ ...validUser, password: "test1234" })
      ).toThrow();

      // No lowercase
      expect(() =>
        CreateUserSchema.parse({ ...validUser, password: "TEST1234" })
      ).toThrow();

      // No number
      expect(() =>
        CreateUserSchema.parse({ ...validUser, password: "TestTest" })
      ).toThrow();
    });

    it("should validate email format", () => {
      const validUser = {
        school_id: "school1",
        email: "test@example.com",
        password: "Test1234",
        role: "editor" as const,
        name: "Test User",
        is_active: true,
      };

      // Valid email
      expect(() => CreateUserSchema.parse(validUser)).not.toThrow();

      // Invalid emails
      expect(() =>
        CreateUserSchema.parse({ ...validUser, email: "invalid" })
      ).toThrow();
      expect(() =>
        CreateUserSchema.parse({ ...validUser, email: "invalid@" })
      ).toThrow();
      expect(() =>
        CreateUserSchema.parse({ ...validUser, email: "@example.com" })
      ).toThrow();
    });

    it("should require all mandatory fields", () => {
      const validUser = {
        school_id: "school1",
        email: "test@example.com",
        password: "Test1234",
        role: "editor" as const,
        name: "Test User",
        is_active: true,
      };

      // Valid user
      expect(() => CreateUserSchema.parse(validUser)).not.toThrow();

      // Missing fields
      expect(() =>
        CreateUserSchema.parse({ ...validUser, school_id: undefined })
      ).toThrow();
      expect(() =>
        CreateUserSchema.parse({ ...validUser, email: undefined })
      ).toThrow();
      expect(() =>
        CreateUserSchema.parse({ ...validUser, password: undefined })
      ).toThrow();
      expect(() =>
        CreateUserSchema.parse({ ...validUser, role: undefined })
      ).toThrow();
      expect(() =>
        CreateUserSchema.parse({ ...validUser, name: undefined })
      ).toThrow();
    });
  });

  describe("Repository Functions", () => {
    it("should have all required repository methods", () => {
      expect(UserRepository.getBySchoolId).toBeDefined();
      expect(UserRepository.getById).toBeDefined();
      expect(UserRepository.getByEmail).toBeDefined();
      expect(UserRepository.getAllByEmail).toBeDefined();
      expect(UserRepository.create).toBeDefined();
      expect(UserRepository.update).toBeDefined();
      expect(UserRepository.updatePassword).toBeDefined();
      expect(UserRepository.deactivate).toBeDefined();
      expect(UserRepository.activate).toBeDefined();
      expect(UserRepository.delete).toBeDefined();
      expect(UserRepository.getSuperAdmins).toBeDefined();
      expect(UserRepository.emailExistsForSchool).toBeDefined();
    });

    it("should return correct types from repository methods", () => {
      // Type checking - these should compile without errors
      const testTypes = async () => {
        const users: any[] = await UserRepository.getBySchoolId("school1");
        const user: any | null = await UserRepository.getById("user1");
        const userByEmail: any | null = await UserRepository.getByEmail(
          "test@example.com",
          "school1"
        );
        const allByEmail: any[] = await UserRepository.getAllByEmail(
          "test@example.com"
        );
        const superAdmins: any[] = await UserRepository.getSuperAdmins();
        const exists: boolean = await UserRepository.emailExistsForSchool(
          "test@example.com",
          "school1"
        );
        const userId: string = await UserRepository.create({
          school_id: "school1",
          email: "test@example.com",
          password_hash: "hash",
          role: "editor",
          name: "Test",
          is_active: true,
        });
        const updateCount: number = await UserRepository.update("user1", {
          name: "New Name",
        });
        const passwordUpdateCount: number = await UserRepository.updatePassword(
          "user1",
          "newhash"
        );
        const deactivateCount: number = await UserRepository.deactivate("user1");
        const activateCount: number = await UserRepository.activate("user1");
        const deleteCount: number = await UserRepository.delete("user1");
      };

      expect(testTypes).toBeDefined();
    });
  });

  describe("Database Schema", () => {
    it("should have users table in SQL_SCHEMA", async () => {
      const { SQL_SCHEMA } = await import("../schema");
      expect(SQL_SCHEMA.users).toBeDefined();
      expect(SQL_SCHEMA.users).toContain("CREATE TABLE IF NOT EXISTS users");
      expect(SQL_SCHEMA.users).toContain("id VARCHAR(50) PRIMARY KEY");
      expect(SQL_SCHEMA.users).toContain("school_id VARCHAR(50) NOT NULL");
      expect(SQL_SCHEMA.users).toContain("email VARCHAR(255) NOT NULL");
      expect(SQL_SCHEMA.users).toContain("password_hash VARCHAR(255) NOT NULL");
      expect(SQL_SCHEMA.users).toContain(
        "role ENUM('super_admin', 'school_admin', 'editor') NOT NULL"
      );
      expect(SQL_SCHEMA.users).toContain("name VARCHAR(255) NOT NULL");
      expect(SQL_SCHEMA.users).toContain("is_active BOOLEAN DEFAULT TRUE");
    });

    it("should have composite unique constraint for email per school", async () => {
      const { SQL_SCHEMA } = await import("../schema");
      expect(SQL_SCHEMA.users).toContain(
        "UNIQUE KEY unique_school_email (school_id, email)"
      );
    });

    it("should have proper indexes for performance", async () => {
      const { SQL_SCHEMA } = await import("../schema");
      expect(SQL_SCHEMA.users).toContain("INDEX idx_email (email)");
      expect(SQL_SCHEMA.users).toContain("INDEX idx_school_id (school_id)");
      expect(SQL_SCHEMA.users).toContain("INDEX idx_role (role)");
    });

    it("should have foreign key constraint to schools table", async () => {
      const { SQL_SCHEMA } = await import("../schema");
      expect(SQL_SCHEMA.users).toContain(
        "FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE"
      );
    });

    it("should have timestamp fields with auto-update", async () => {
      const { SQL_SCHEMA } = await import("../schema");
      expect(SQL_SCHEMA.users).toContain(
        "created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
      );
      expect(SQL_SCHEMA.users).toContain(
        "updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
      );
    });
  });
});
