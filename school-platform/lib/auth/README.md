# Authentication Module

This module provides secure password hashing and validation services for the admin authentication system.

## Password Service

The password service implements bcrypt-based password hashing with strong security requirements.

### Features

- **Secure Hashing**: Uses bcrypt with minimum 12 salt rounds
- **Password Strength Validation**: Enforces strong password requirements
- **Password Verification**: Secure password comparison
- **Hash Analysis**: Utilities to inspect hash security

### Password Requirements

All passwords must meet the following criteria:

- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)

### Usage

#### Hashing a Password

```typescript
import { hashPassword } from '@/lib/auth';

// Hash a password (automatically validates strength)
const hash = await hashPassword('SecurePass123');
// Returns: $2a$12$...
```

#### Verifying a Password

```typescript
import { verifyPassword } from '@/lib/auth';

// Verify a password against a hash
const isValid = await verifyPassword('SecurePass123', hash);
// Returns: true or false
```

#### Validating Password Strength

```typescript
import { validatePasswordStrength } from '@/lib/auth';

// Check password strength without hashing
const result = validatePasswordStrength('weak');
console.log(result.isValid); // false
console.log(result.errors); // ['Password must be at least 8 characters', ...]
```

#### Checking Hash Security

```typescript
import { isHashSecure, getHashRounds } from '@/lib/auth';

// Check if a hash uses minimum required rounds
const isSecure = isHashSecure(hash);
// Returns: true if hash uses 12+ rounds

// Get the number of rounds used
const rounds = getHashRounds(hash);
// Returns: 12 (or null if invalid)
```

### Integration with User Creation

The password service integrates with the user validation schema:

```typescript
import { CreateUserSchema } from '@/lib/db/validation';
import { hashPassword } from '@/lib/auth';

// Validate user data (includes password strength check)
const userData = CreateUserSchema.parse({
  school_id: 'school1',
  email: 'admin@school.com',
  password: 'SecurePass123',
  role: 'school_admin',
  name: 'Admin User',
  is_active: true,
});

// Hash the password before storing
const passwordHash = await hashPassword(userData.password);

// Store user with hashed password
await UserRepository.create({
  ...userData,
  password_hash: passwordHash,
});
```

### Security Considerations

1. **Never store plain text passwords**: Always hash passwords before storing
2. **Use the provided functions**: Don't implement custom hashing logic
3. **Validate before hashing**: The `hashPassword` function validates automatically
4. **Handle errors gracefully**: Don't expose detailed error messages to users
5. **Use constant-time comparison**: The `verifyPassword` function uses bcrypt's secure comparison

### Error Handling

The password service throws descriptive errors for invalid inputs:

```typescript
try {
  await hashPassword('weak');
} catch (error) {
  // Error: Password does not meet requirements: Password must be at least 8 characters, ...
}
```

For password verification, errors are caught internally and return `false` to prevent timing attacks.

### Testing

The password service includes comprehensive unit tests:

```bash
npm test -- lib/auth/__tests__/password.test.ts
```

Tests cover:
- Password strength validation
- Hash generation and verification
- Edge cases (special characters, unicode, long passwords)
- Security requirements (minimum rounds)
- Error handling

### Requirements Validation

This implementation satisfies the following requirements from the admin-authentication-system spec:

- **Requirement 1.3**: Hash passwords using bcrypt with minimum 12 rounds
- **Requirement 7.1**: Enforce password requirements (8 chars, uppercase, lowercase, number)
- **Requirement 7.2**: Secure password storage with bcrypt
- **Requirement 7.4**: Validate password strength before accepting new passwords

### API Reference

#### `hashPassword(password: string): Promise<string>`

Hashes a password using bcrypt with 12 salt rounds.

- **Parameters**: `password` - Plain text password to hash
- **Returns**: Promise resolving to bcrypt hash
- **Throws**: Error if password is empty or doesn't meet strength requirements

#### `verifyPassword(password: string, hash: string): Promise<boolean>`

Verifies a password against a bcrypt hash.

- **Parameters**: 
  - `password` - Plain text password to verify
  - `hash` - Bcrypt hash to verify against
- **Returns**: Promise resolving to true if password matches, false otherwise
- **Note**: Never throws, returns false for any error

#### `validatePasswordStrength(password: string): PasswordValidationResult`

Validates password strength without hashing.

- **Parameters**: `password` - Password to validate
- **Returns**: Object with `isValid` boolean and `errors` array
- **Note**: Synchronous function

#### `isHashSecure(hash: string): boolean`

Checks if a hash uses minimum required salt rounds.

- **Parameters**: `hash` - Bcrypt hash to check
- **Returns**: True if hash uses 12+ rounds, false otherwise

#### `getHashRounds(hash: string): number | null`

Extracts the number of rounds from a bcrypt hash.

- **Parameters**: `hash` - Bcrypt hash to analyze
- **Returns**: Number of rounds, or null if hash is invalid

#### `PASSWORD_REQUIREMENTS`

Constant object containing password requirements:

```typescript
{
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
}
```
