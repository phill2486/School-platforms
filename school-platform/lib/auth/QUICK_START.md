# Password Service Quick Start

## Installation

The password service is already set up and ready to use. Dependencies are installed.

## Basic Usage

### 1. Hash a Password

```typescript
import { hashPassword } from '@/lib/auth';

const hash = await hashPassword('SecurePass123');
```

### 2. Verify a Password

```typescript
import { verifyPassword } from '@/lib/auth';

const isValid = await verifyPassword('SecurePass123', hash);
```

### 3. Validate Password Strength

```typescript
import { validatePasswordStrength } from '@/lib/auth';

const result = validatePasswordStrength('weak');
if (!result.isValid) {
  console.log(result.errors);
  // ['Password must be at least 8 characters', ...]
}
```

## Common Patterns

### Creating a User

```typescript
import { hashPassword } from '@/lib/auth';
import { UserRepository } from '@/lib/db/repositories';
import { CreateUserSchema } from '@/lib/db/validation';

// Validate input
const userData = CreateUserSchema.parse({
  school_id: 'school1',
  email: 'admin@school.com',
  password: 'SecurePass123',
  role: 'school_admin',
  name: 'Admin User',
  is_active: true,
});

// Hash password
const passwordHash = await hashPassword(userData.password);

// Create user
const userId = await UserRepository.create({
  school_id: userData.school_id,
  email: userData.email,
  password_hash: passwordHash,
  role: userData.role,
  name: userData.name,
  is_active: userData.is_active,
});
```

### Authenticating a User

```typescript
import { verifyPassword } from '@/lib/auth';
import { UserRepository } from '@/lib/db/repositories';

// Find user
const user = await UserRepository.getByEmail(email, schoolId);
if (!user) {
  return { error: 'Invalid email or password' };
}

// Verify password
const isValid = await verifyPassword(password, user.password_hash);
if (!isValid) {
  return { error: 'Invalid email or password' };
}

// Success
return { user };
```

### Updating a Password

```typescript
import { hashPassword } from '@/lib/auth';
import { UserRepository } from '@/lib/db/repositories';

// Hash new password
const passwordHash = await hashPassword(newPassword);

// Update in database
await UserRepository.updatePassword(userId, passwordHash);
```

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Security Notes

1. **Never store plain text passwords**
2. **Always use the provided functions**
3. **Don't expose detailed error messages to users**
4. **Use generic messages for authentication failures**

## Testing

Run the test suite:

```bash
npm test -- lib/auth/__tests__/password.test.ts
```

## More Information

See [README.md](./README.md) for complete documentation.
