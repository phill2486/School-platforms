# Users Table - Quick Reference

## Overview
The users table provides role-based authentication and authorization for the multi-school platform. It supports three distinct roles with different access levels.

## Roles

| Role | Access Level | Permissions |
|------|-------------|-------------|
| `super_admin` | All schools + system | Full access to all schools and system settings |
| `school_admin` | Single school | Manage their assigned school and users |
| `editor` | Single school | Content management only, no user management |

## Table Schema

```sql
CREATE TABLE users (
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
```

## Usage Examples

### Import Repository and Types

```typescript
import { UserRepository } from "@/lib/db/repositories";
import { CreateUserSchema, User } from "@/lib/db/validation";
import bcrypt from "bcryptjs";
```

### Create a New User

```typescript
// Validate input data
const userData = CreateUserSchema.parse({
  school_id: "nursery1",
  email: "admin@school.com",
  password: "SecurePass123",
  role: "school_admin",
  name: "John Doe",
  is_active: true,
});

// Hash password
const password_hash = await bcrypt.hash(userData.password, 12);

// Create user
const userId = await UserRepository.create({
  ...userData,
  password_hash,
});
```

### Get User by Email (for Authentication)

```typescript
// Get user for specific school
const user = await UserRepository.getByEmail(
  "admin@school.com",
  "nursery1"
);

if (user && user.is_active) {
  // Verify password
  const isValid = await bcrypt.compare(password, user.password_hash);
  if (isValid) {
    // Authentication successful
  }
}
```

### Get All Users for a School

```typescript
const users = await UserRepository.getBySchoolId("nursery1");
// Returns only active users, ordered by name
```

### Update User

```typescript
await UserRepository.update(userId, {
  name: "Jane Doe",
  role: "editor",
});
```

### Update Password

```typescript
const newPasswordHash = await bcrypt.hash("NewSecurePass123", 12);
await UserRepository.updatePassword(userId, newPasswordHash);
```

### Deactivate User (Soft Delete)

```typescript
await UserRepository.deactivate(userId);
// User can no longer log in, but data is preserved
```

### Activate User

```typescript
await UserRepository.activate(userId);
// User can log in again
```

### Delete User (Hard Delete)

```typescript
await UserRepository.delete(userId);
// Permanently removes user from database
```

### Get All Super Admins

```typescript
const superAdmins = await UserRepository.getSuperAdmins();
// Returns all active super_admin users
```

### Check Email Uniqueness

```typescript
const exists = await UserRepository.emailExistsForSchool(
  "admin@school.com",
  "nursery1"
);

if (exists) {
  throw new Error("Email already registered for this school");
}
```

## Password Requirements

Passwords must meet the following criteria:
- Minimum 8 characters
- At least 1 uppercase letter (A-Z)
- At least 1 lowercase letter (a-z)
- At least 1 number (0-9)

Example valid passwords:
- `SecurePass123`
- `MyP@ssw0rd`
- `Admin2024!`

## Validation

All user data is validated using Zod schemas:

```typescript
import { CreateUserSchema, UpdateUserSchema, UserRoleSchema } from "@/lib/db/validation";

// Validate user creation
try {
  const validData = CreateUserSchema.parse(userData);
} catch (error) {
  // Handle validation errors
  console.error(error.errors);
}

// Validate role
try {
  const role = UserRoleSchema.parse("school_admin"); // Valid
  const invalid = UserRoleSchema.parse("admin"); // Throws error
} catch (error) {
  console.error("Invalid role");
}
```

## Constraints

### Composite Unique Constraint
- Email must be unique per school
- Same email can exist across different schools
- Example: `admin@example.com` can exist for both `nursery1` and `primary1`

### Foreign Key Constraint
- `school_id` must reference an existing school
- When a school is deleted, all associated users are deleted (CASCADE)

### Role Constraint
- Only three roles are allowed: `super_admin`, `school_admin`, `editor`
- Database enforces this at the schema level

## Indexes

Three indexes optimize query performance:

1. **idx_email**: Fast authentication lookups by email
2. **idx_school_id**: Fast filtering by school
3. **idx_role**: Fast role-based queries

The composite unique constraint also serves as an index for `(school_id, email)` lookups.

## Migration

To create the users table in your database:

```bash
# Using ES module migration
node lib/db/migrations/003_add_users_table.mjs

# Or using TypeScript (requires ts-node)
npx ts-node lib/db/migrations/003_add_users_table.ts
```

## Verification

To verify the implementation:

```bash
node lib/db/__tests__/verify-users-table.mjs
```

This runs 25 tests covering:
- Schema structure
- Constraints
- Indexes
- Validation rules

## TypeScript Types

```typescript
// User record from database
interface User {
  id: string;
  school_id: string;
  email: string;
  password_hash: string;
  role: "super_admin" | "school_admin" | "editor";
  name: string;
  is_active: boolean;
  created_at?: Date;
  updated_at?: Date;
}

// User creation (without password_hash, with password)
interface CreateUser {
  school_id: string;
  email: string;
  password: string; // Plain text, will be hashed
  role: "super_admin" | "school_admin" | "editor";
  name: string;
  is_active: boolean;
}

// User update (all fields optional except id and school_id)
interface UpdateUser {
  email?: string;
  role?: "super_admin" | "school_admin" | "editor";
  name?: string;
  is_active?: boolean;
}
```

## Security Best Practices

1. **Always hash passwords** using bcrypt with minimum 12 rounds
2. **Never store plain text passwords** in the database
3. **Validate input** using Zod schemas before database operations
4. **Use parameterized queries** (handled by repository layer)
5. **Implement rate limiting** for authentication attempts
6. **Log authentication events** for security monitoring
7. **Use HTTPS** for all authentication endpoints
8. **Implement session management** with proper expiration

## Common Patterns

### Authentication Flow

```typescript
async function authenticateUser(email: string, password: string, schoolId: string) {
  // 1. Get user by email and school
  const user = await UserRepository.getByEmail(email, schoolId);
  
  // 2. Check if user exists and is active
  if (!user || !user.is_active) {
    throw new Error("Invalid credentials");
  }
  
  // 3. Verify password
  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    throw new Error("Invalid credentials");
  }
  
  // 4. Return user (without password_hash)
  const { password_hash, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
```

### Role-Based Access Control

```typescript
function canAccessSchool(user: User, schoolId: string): boolean {
  // Super admins can access all schools
  if (user.role === "super_admin") {
    return true;
  }
  
  // Other roles can only access their assigned school
  return user.school_id === schoolId;
}

function canManageUsers(user: User): boolean {
  // Only super_admin and school_admin can manage users
  return user.role === "super_admin" || user.role === "school_admin";
}

function canEditContent(user: User): boolean {
  // All roles can edit content
  return true;
}
```

## Error Handling

```typescript
try {
  const userId = await UserRepository.create(userData);
} catch (error) {
  if (error.code === "ER_DUP_ENTRY") {
    // Duplicate email for this school
    throw new Error("Email already registered for this school");
  } else if (error.code === "ER_NO_REFERENCED_ROW_2") {
    // Invalid school_id
    throw new Error("School does not exist");
  } else {
    // Other database errors
    throw new Error("Failed to create user");
  }
}
```

## Related Files

- **Schema**: `lib/db/schema.ts`
- **Validation**: `lib/db/validation.ts`
- **Repository**: `lib/db/repositories.ts`
- **Migration**: `lib/db/migrations/003_add_users_table.mjs`
- **Tests**: `lib/db/__tests__/verify-users-table.mjs`

## Support

For issues or questions:
1. Check the verification script output
2. Review the task summary: `.kiro/specs/admin-authentication-system/TASK_2.1_SUMMARY.md`
3. Consult the design document: `.kiro/specs/admin-authentication-system/design.md`
