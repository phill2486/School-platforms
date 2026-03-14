/**
 * Users Table Verification Script
 * 
 * Verifies the users table implementation meets requirements:
 * - Requirement 1.1: Users table with correct fields
 * - Requirement 1.2: Composite unique constraint for email per school
 * - Requirement 1.5: Role enum with super_admin, school_admin, editor
 * 
 * Usage:
 *   node lib/db/__tests__/verify-users-table.mjs
 */

import { SQL_SCHEMA } from "../schema.ts";
import { UserRoleSchema, CreateUserSchema } from "../validation.ts";

console.log("🔍 Verifying Users Table Implementation\n");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    passed++;
  } catch (error) {
    console.log(`✗ ${name}`);
    console.log(`  Error: ${error.message}`);
    failed++;
  }
}

// ============================================================================
// SCHEMA TESTS
// ============================================================================

console.log("Schema Tests:");
console.log("─────────────");

test("Users table exists in SQL_SCHEMA", () => {
  if (!SQL_SCHEMA.users) {
    throw new Error("SQL_SCHEMA.users is undefined");
  }
});

test("Table has id field (VARCHAR(50) PRIMARY KEY)", () => {
  if (!SQL_SCHEMA.users.includes("id VARCHAR(50) PRIMARY KEY")) {
    throw new Error("Missing or incorrect id field");
  }
});

test("Table has school_id field (VARCHAR(50) NOT NULL)", () => {
  if (!SQL_SCHEMA.users.includes("school_id VARCHAR(50) NOT NULL")) {
    throw new Error("Missing or incorrect school_id field");
  }
});

test("Table has email field (VARCHAR(255) NOT NULL)", () => {
  if (!SQL_SCHEMA.users.includes("email VARCHAR(255) NOT NULL")) {
    throw new Error("Missing or incorrect email field");
  }
});

test("Table has password_hash field (VARCHAR(255) NOT NULL)", () => {
  if (!SQL_SCHEMA.users.includes("password_hash VARCHAR(255) NOT NULL")) {
    throw new Error("Missing or incorrect password_hash field");
  }
});

test("Table has role field with correct ENUM values", () => {
  if (
    !SQL_SCHEMA.users.includes(
      "role ENUM('super_admin', 'school_admin', 'editor') NOT NULL"
    )
  ) {
    throw new Error("Missing or incorrect role field");
  }
});

test("Table has name field (VARCHAR(255) NOT NULL)", () => {
  if (!SQL_SCHEMA.users.includes("name VARCHAR(255) NOT NULL")) {
    throw new Error("Missing or incorrect name field");
  }
});

test("Table has is_active field (BOOLEAN DEFAULT TRUE)", () => {
  if (!SQL_SCHEMA.users.includes("is_active BOOLEAN DEFAULT TRUE")) {
    throw new Error("Missing or incorrect is_active field");
  }
});

test("Table has created_at timestamp", () => {
  if (
    !SQL_SCHEMA.users.includes("created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
  ) {
    throw new Error("Missing or incorrect created_at field");
  }
});

test("Table has updated_at timestamp with auto-update", () => {
  if (
    !SQL_SCHEMA.users.includes(
      "updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
    )
  ) {
    throw new Error("Missing or incorrect updated_at field");
  }
});

// ============================================================================
// CONSTRAINT TESTS
// ============================================================================

console.log("\nConstraint Tests:");
console.log("─────────────────");

test("Composite unique constraint for (school_id, email)", () => {
  if (
    !SQL_SCHEMA.users.includes("UNIQUE KEY unique_school_email (school_id, email)")
  ) {
    throw new Error("Missing composite unique constraint");
  }
});

test("Foreign key to schools table with CASCADE delete", () => {
  if (
    !SQL_SCHEMA.users.includes(
      "FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE"
    )
  ) {
    throw new Error("Missing or incorrect foreign key constraint");
  }
});

// ============================================================================
// INDEX TESTS
// ============================================================================

console.log("\nIndex Tests:");
console.log("────────────");

test("Index on email field", () => {
  if (!SQL_SCHEMA.users.includes("INDEX idx_email (email)")) {
    throw new Error("Missing email index");
  }
});

test("Index on school_id field", () => {
  if (!SQL_SCHEMA.users.includes("INDEX idx_school_id (school_id)")) {
    throw new Error("Missing school_id index");
  }
});

test("Index on role field", () => {
  if (!SQL_SCHEMA.users.includes("INDEX idx_role (role)")) {
    throw new Error("Missing role index");
  }
});

// ============================================================================
// VALIDATION TESTS
// ============================================================================

console.log("\nValidation Tests:");
console.log("─────────────────");

test("UserRoleSchema accepts 'super_admin'", () => {
  UserRoleSchema.parse("super_admin");
});

test("UserRoleSchema accepts 'school_admin'", () => {
  UserRoleSchema.parse("school_admin");
});

test("UserRoleSchema accepts 'editor'", () => {
  UserRoleSchema.parse("editor");
});

test("UserRoleSchema rejects invalid roles", () => {
  try {
    UserRoleSchema.parse("admin");
    throw new Error("Should have rejected 'admin' role");
  } catch (error) {
    if (error.message.includes("Should have rejected")) {
      throw error;
    }
    // Expected to throw validation error
  }
});

test("CreateUserSchema validates password strength (min 8 chars)", () => {
  try {
    CreateUserSchema.parse({
      school_id: "school1",
      email: "test@example.com",
      password: "Test12",
      role: "editor",
      name: "Test User",
      is_active: true,
    });
    throw new Error("Should have rejected short password");
  } catch (error) {
    if (error.message.includes("Should have rejected")) {
      throw error;
    }
    // Expected to throw validation error
  }
});

test("CreateUserSchema validates password has uppercase", () => {
  try {
    CreateUserSchema.parse({
      school_id: "school1",
      email: "test@example.com",
      password: "test1234",
      role: "editor",
      name: "Test User",
      is_active: true,
    });
    throw new Error("Should have rejected password without uppercase");
  } catch (error) {
    if (error.message.includes("Should have rejected")) {
      throw error;
    }
    // Expected to throw validation error
  }
});

test("CreateUserSchema validates password has lowercase", () => {
  try {
    CreateUserSchema.parse({
      school_id: "school1",
      email: "test@example.com",
      password: "TEST1234",
      role: "editor",
      name: "Test User",
      is_active: true,
    });
    throw new Error("Should have rejected password without lowercase");
  } catch (error) {
    if (error.message.includes("Should have rejected")) {
      throw error;
    }
    // Expected to throw validation error
  }
});

test("CreateUserSchema validates password has number", () => {
  try {
    CreateUserSchema.parse({
      school_id: "school1",
      email: "test@example.com",
      password: "TestTest",
      role: "editor",
      name: "Test User",
      is_active: true,
    });
    throw new Error("Should have rejected password without number");
  } catch (error) {
    if (error.message.includes("Should have rejected")) {
      throw error;
    }
    // Expected to throw validation error
  }
});

test("CreateUserSchema accepts valid user data", () => {
  CreateUserSchema.parse({
    school_id: "school1",
    email: "test@example.com",
    password: "Test1234",
    role: "editor",
    name: "Test User",
    is_active: true,
  });
});

test("CreateUserSchema validates email format", () => {
  try {
    CreateUserSchema.parse({
      school_id: "school1",
      email: "invalid-email",
      password: "Test1234",
      role: "editor",
      name: "Test User",
      is_active: true,
    });
    throw new Error("Should have rejected invalid email");
  } catch (error) {
    if (error.message.includes("Should have rejected")) {
      throw error;
    }
    // Expected to throw validation error
  }
});

// ============================================================================
// SUMMARY
// ============================================================================

console.log("\n" + "=".repeat(50));
console.log(`Tests Passed: ${passed}`);
console.log(`Tests Failed: ${failed}`);
console.log("=".repeat(50));

if (failed === 0) {
  console.log("\n✓ All tests passed! Users table implementation is correct.");
  process.exit(0);
} else {
  console.log("\n✗ Some tests failed. Please review the implementation.");
  process.exit(1);
}
