# Admin Authentication System Design

## Overview

The Admin Authentication System provides secure, role-based access control for the multi-school platform, enabling different types of administrators to manage their respective schools and content. The system integrates with NextAuth.js for authentication, uses the existing MySQL database infrastructure, and supports 30 schools across nursery, primary, and secondary categories.

### Key Features

- **Secure Authentication**: Email/password authentication with bcrypt hashing and rate limiting
- **Role-Based Access Control**: Three-tier role system (super_admin, school_admin, editor)
- **School Context Management**: Automatic data isolation by school_id
- **NextAuth.js Integration**: Database sessions with MySQL adapter
- **Protected Routes**: Middleware-based route protection for admin areas
- **Password Security**: Strong password requirements and secure reset functionality

### Integration Points

- **Database**: Extends existing MySQL schema with users and session tables
- **Repository Pattern**: Integrates with existing lib/db/repositories.ts structure
- **Validation**: Extends existing Zod validation system in lib/db/validation.ts
- **Connection Pool**: Uses existing database connection infrastructure

## Architecture

### System Components

```mermaid
graph TB
    A[Client Browser] --> B[NextAuth.js Provider]
    B --> C[Authentication Middleware]
    C --> D[Role Manager]
    D --> E[School Context Manager]
    E --> F[Protected Admin Routes]
    
    B --> G[Database Adapter]
    G --> H[MySQL Database]
    H --> I[Users Table]
    H --> J[Sessions Table]
    H --> K[Existing School Tables]
    
    L[Password Hasher] --> I
    M[Session Manager] --> J
    N[Login Handler] --> B
    
    subgraph "Database Layer"
        H
        I
        J
        K
    end
    
    subgraph "Authentication Layer"
        B
        C
        L
        M
        N
    end
    
    subgraph "Authorization Layer"
        D
        E
    end
```

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant L as Login Page
    participant N as NextAuth
    participant D as Database
    participant A as Admin Dashboard
    
    U->>L: Enter credentials
    L->>N: Submit login
    N->>D: Validate user
    D-->>N: User data + role
    N->>D: Create session
    N-->>L: Authentication success
    L->>A: Redirect to dashboard
    A->>N: Check session
    N->>D: Validate session
    D-->>N: Session valid
    N-->>A: User context + school access
```

### Role Hierarchy

```mermaid
graph TD
    A[super_admin] --> B[All Schools Access]
    A --> C[System Settings]
    A --> D[User Management]
    
    E[school_admin] --> F[Single School Access]
    E --> G[School Content Management]
    E --> H[School User Management]
    
    I[editor] --> J[Single School Access]
    I --> K[Content Management Only]
    I --> L[No User Management]
```

## Components and Interfaces

### Database Schema Extensions

#### Users Table
```sql
CREATE TABLE IF NOT EXISTS users (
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

#### NextAuth Sessions Tables
```sql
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
  INDEX idx_userId (userId)
);

CREATE TABLE IF NOT EXISTS sessions (
  id VARCHAR(255) PRIMARY KEY,
  sessionToken VARCHAR(255) UNIQUE NOT NULL,
  userId VARCHAR(255) NOT NULL,
  expires DATETIME NOT NULL,
  INDEX idx_sessionToken (sessionToken),
  INDEX idx_userId (userId)
);

CREATE TABLE IF NOT EXISTS verification_tokens (
  identifier VARCHAR(255) NOT NULL,
  token VARCHAR(255) UNIQUE NOT NULL,
  expires DATETIME NOT NULL,
  PRIMARY KEY (identifier, token)
);
```

### Core Interfaces

#### User Management Interface
```typescript
interface User {
  id: string;
  school_id: string;
  email: string;
  password_hash: string;
  role: 'super_admin' | 'school_admin' | 'editor';
  name: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

interface CreateUser {
  school_id: string;
  email: string;
  password: string;
  role: 'super_admin' | 'school_admin' | 'editor';
  name: string;
}

interface AuthSession {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    school_id: string;
  };
  expires: string;
}
```

#### Authentication Service Interface
```typescript
interface AuthenticationService {
  validateCredentials(email: string, password: string): Promise<User | null>;
  hashPassword(password: string): Promise<string>;
  verifyPassword(password: string, hash: string): Promise<boolean>;
  createUser(userData: CreateUser): Promise<string>;
  updateUser(id: string, updates: Partial<User>): Promise<void>;
  deactivateUser(id: string): Promise<void>;
}
```

#### Role Manager Interface
```typescript
interface RoleManager {
  hasPermission(user: User, resource: string, action: string): boolean;
  getAccessibleSchools(user: User): Promise<string[]>;
  canAccessSchool(user: User, schoolId: string): boolean;
  getPermissions(role: string): Permission[];
}

interface Permission {
  resource: string;
  actions: string[];
  scope: 'own_school' | 'all_schools' | 'system';
}
```

### NextAuth.js Configuration

#### Provider Configuration
```typescript
// lib/auth/config.ts
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@next-auth/prisma-adapter';

export const authOptions: NextAuthOptions = {
  adapter: MySQLAdapter(connectionPool),
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        // Validate credentials against users table
        // Return user object with role and school_id
      }
    })
  ],
  session: {
    strategy: 'database',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  callbacks: {
    async session({ session, user }) {
      // Add role and school_id to session
      return session;
    }
  },
  pages: {
    signIn: '/admin/login',
    error: '/admin/error',
  }
};
```

### Middleware Implementation

#### Route Protection Middleware
```typescript
// middleware.ts
import { withAuth } from 'next-auth/middleware';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;
    
    // Check if accessing admin routes
    if (pathname.startsWith('/admin')) {
      if (!token) {
        return NextResponse.redirect(new URL('/admin/login', req.url));
      }
      
      // Role-based access control
      if (pathname.startsWith('/admin/system') && token.role !== 'super_admin') {
        return NextResponse.redirect(new URL('/admin/unauthorized', req.url));
      }
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        // Allow public routes
        if (!pathname.startsWith('/admin')) return true;
        
        // Require authentication for admin routes
        return !!token;
      }
    }
  }
);

export const config = {
  matcher: ['/admin/:path*']
};
```

## Data Models

### User Entity Model
```typescript
// lib/db/models/User.ts
export class UserModel {
  constructor(
    public id: string,
    public school_id: string,
    public email: string,
    public password_hash: string,
    public role: UserRole,
    public name: string,
    public is_active: boolean,
    public created_at: Date,
    public updated_at: Date
  ) {}
  
  canAccessSchool(schoolId: string): boolean {
    if (this.role === 'super_admin') return true;
    return this.school_id === schoolId;
  }
  
  hasPermission(resource: string, action: string): boolean {
    const permissions = ROLE_PERMISSIONS[this.role];
    return permissions.some(p => 
      p.resource === resource && p.actions.includes(action)
    );
  }
}
```

### Permission Model
```typescript
// lib/auth/permissions.ts
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: [
    { resource: 'schools', actions: ['read', 'write', 'delete'], scope: 'all_schools' },
    { resource: 'users', actions: ['read', 'write', 'delete'], scope: 'all_schools' },
    { resource: 'system', actions: ['read', 'write'], scope: 'system' }
  ],
  school_admin: [
    { resource: 'schools', actions: ['read', 'write'], scope: 'own_school' },
    { resource: 'users', actions: ['read', 'write'], scope: 'own_school' },
    { resource: 'content', actions: ['read', 'write', 'delete'], scope: 'own_school' }
  ],
  editor: [
    { resource: 'content', actions: ['read', 'write'], scope: 'own_school' },
    { resource: 'schools', actions: ['read'], scope: 'own_school' }
  ]
};
```

### Repository Extensions

#### User Repository
```typescript
// lib/db/repositories/UserRepository.ts
export const UserRepository = {
  async getByEmail(email: string): Promise<User | null> {
    return queryOne<User>(
      'SELECT * FROM users WHERE email = ? AND is_active = TRUE',
      [email]
    );
  },
  
  async getBySchoolId(schoolId: string): Promise<User[]> {
    return query<User>(
      'SELECT * FROM users WHERE school_id = ? AND is_active = TRUE ORDER BY name ASC',
      [schoolId]
    );
  },
  
  async create(userData: CreateUser & { password_hash: string }): Promise<string> {
    const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sql = `
      INSERT INTO users (id, school_id, email, password_hash, role, name, is_active)
      VALUES (?, ?, ?, ?, ?, ?, TRUE)
    `;
    await insert(sql, [
      id,
      userData.school_id,
      userData.email,
      userData.password_hash,
      userData.role,
      userData.name
    ]);
    return id;
  },
  
  async updatePassword(id: string, passwordHash: string): Promise<void> {
    await update(
      'UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [passwordHash, id]
    );
  },
  
  async deactivate(id: string): Promise<void> {
    await update(
      'UPDATE users SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  }
};
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Email uniqueness per school

*For any* school and email combination, attempting to create multiple users with the same email within the same school should fail after the first successful creation.

**Validates: Requirements 1.2**

### Property 2: Password hashing consistency

*For any* password, the system should hash it using bcrypt with minimum 12 rounds, and the resulting hash should be verifiable against the original password.

**Validates: Requirements 1.3, 7.2**

### Property 3: User creation validation

*For any* user creation attempt, the system should validate email format and password strength requirements before creating the user record.

**Validates: Requirements 1.4, 7.1, 7.4**

### Property 4: Role constraint enforcement

*For any* user creation or update attempt, only the valid roles (super_admin, school_admin, editor) should be accepted, and invalid roles should be rejected.

**Validates: Requirements 1.5**

### Property 5: Session expiration behavior

*For any* created session, it should expire after the configured time period and become invalid for authentication.

**Validates: Requirements 2.2**

### Property 6: JWT token structure

*For any* generated JWT token, it should contain the required claims (user ID, role, school_id, expiration) and be properly signed.

**Validates: Requirements 2.3**

### Property 7: Credential validation consistency

*For any* login attempt, valid credentials should result in successful authentication, and invalid credentials should result in failure with generic error message.

**Validates: Requirements 3.1, 3.2**

### Property 8: Session creation on successful login

*For any* successful authentication, a secure session should be created and stored in the database with proper expiration.

**Validates: Requirements 3.3**

### Property 9: Rate limiting enforcement

*For any* IP address or user, after 5 failed login attempts within 15 minutes, further attempts should be blocked until the time window expires.

**Validates: Requirements 3.4**

### Property 10: Inactive user access denial

*For any* user account marked as inactive, login attempts should fail regardless of correct credentials.

**Validates: Requirements 3.5**

### Property 11: Super admin universal access

*For any* super_admin user, they should have access to all schools and system settings without restriction.

**Validates: Requirements 4.1**

### Property 12: School admin access restriction

*For any* school_admin user, they should only have access to their assigned school and be denied access to other schools.

**Validates: Requirements 4.2**

### Property 13: Editor permission limitation

*For any* editor user, they should only have content management permissions within their assigned school.

**Validates: Requirements 4.3**

### Property 14: Protected route authentication

*For any* protected route access, both authentication status and appropriate authorization should be verified before granting access.

**Validates: Requirements 4.4**

### Property 15: Role-based UI rendering

*For any* authenticated user, the UI components and navigation should reflect only the features and schools they have permission to access.

**Validates: Requirements 4.5**

### Property 16: Admin route protection

*For any* route under /admin/*, access should require valid authentication, and unauthenticated requests should be redirected to login.

**Validates: Requirements 5.1, 5.2**

### Property 17: Post-login redirect preservation

*For any* authentication flow initiated from a protected route, successful login should redirect the user to their originally intended destination.

**Validates: Requirements 5.3**

### Property 18: Session validation on route access

*For any* protected route access, the session should be validated for expiry, and expired sessions should trigger re-authentication.

**Validates: Requirements 5.4, 5.5**

### Property 19: School context data filtering

*For any* database query performed by a non-super-admin user, results should be automatically filtered to include only data from their assigned school.

**Validates: Requirements 6.1, 6.2**

### Property 20: Super admin school selection

*For any* super_admin user, they should be able to select and switch between different schools for management purposes.

**Validates: Requirements 6.3**

### Property 21: Cross-school access prevention

*For any* school_admin or editor user, attempts to access data from schools other than their assigned school should be denied.

**Validates: Requirements 6.4, 6.5**

### Property 22: Password reset token security

*For any* password reset request, the generated reset token should be cryptographically secure, unique, and have appropriate expiration.

**Validates: Requirements 7.3**

### Property 23: Authentication audit logging

*For any* authentication attempt (successful or failed), the event should be logged with appropriate details for security monitoring.

**Validates: Requirements 7.5**

### Property 24: Database table initialization

*For any* system startup where authentication tables don't exist, they should be created automatically with correct schema and constraints.

**Validates: Requirements 8.4**

## Error Handling

### Authentication Errors

**Invalid Credentials**
- Return generic "Invalid email or password" message for all authentication failures
- Log specific failure reason (wrong password, user not found, inactive account) for security monitoring
- Implement consistent response timing to prevent timing attacks

**Rate Limiting**
- Return "Too many login attempts. Please try again later." message
- Include retry-after information in response headers
- Log rate limiting events for security analysis

**Session Errors**
- Handle expired sessions gracefully with redirect to login
- Clear invalid session data from client storage
- Provide clear messaging about session timeout

### Authorization Errors

**Insufficient Permissions**
- Return 403 Forbidden with appropriate error message
- Log unauthorized access attempts
- Redirect to appropriate error page with context

**Cross-School Access**
- Detect and prevent cross-school data access attempts
- Log security violations for monitoring
- Return generic "Access denied" message

### Database Errors

**Connection Failures**
- Implement retry logic with exponential backoff
- Fallback to cached session data when possible
- Graceful degradation of non-critical features

**Constraint Violations**
- Handle unique constraint violations (duplicate emails) gracefully
- Provide user-friendly error messages
- Log constraint violations for debugging

### Password Security Errors

**Weak Passwords**
- Provide specific feedback on password requirements
- Prevent submission of weak passwords
- Guide users toward stronger password creation

**Hash Failures**
- Handle bcrypt failures gracefully
- Log hashing errors for investigation
- Prevent user creation with unhashed passwords

## Testing Strategy

### Dual Testing Approach

The authentication system requires both unit testing and property-based testing for comprehensive coverage:

**Unit Tests** focus on:
- Specific authentication scenarios and edge cases
- Integration points with NextAuth.js and database
- Error conditions and security edge cases
- Middleware behavior and route protection

**Property Tests** focus on:
- Universal properties that hold for all inputs
- Comprehensive input coverage through randomization
- Security properties across all user roles and schools
- Data integrity and consistency properties

### Property-Based Testing Configuration

**Testing Library**: fast-check for TypeScript/JavaScript property-based testing
**Test Configuration**: Minimum 100 iterations per property test
**Test Tagging**: Each property test must reference its design document property

Tag format: **Feature: admin-authentication-system, Property {number}: {property_text}**

### Unit Testing Focus Areas

**Authentication Flow Testing**
- Login with valid/invalid credentials
- Session creation and validation
- Password hashing and verification
- Rate limiting behavior

**Authorization Testing**
- Role-based access control
- School context filtering
- Cross-school access prevention
- Protected route middleware

**Integration Testing**
- NextAuth.js provider configuration
- Database adapter functionality
- Repository pattern integration
- Validation schema integration

**Security Testing**
- Password strength validation
- Session security and expiration
- CSRF protection
- SQL injection prevention

### Property Testing Implementation

Each correctness property must be implemented as a single property-based test:

```typescript
// Example property test structure
describe('Feature: admin-authentication-system', () => {
  it('Property 2: Password hashing consistency', () => {
    fc.assert(fc.property(
      fc.string({ minLength: 8 }), // Generate random passwords
      async (password) => {
        const hash = await hashPassword(password);
        const isValid = await verifyPassword(password, hash);
        
        // Property: hashed password should verify against original
        expect(isValid).toBe(true);
        // Property: hash should use bcrypt format
        expect(hash).toMatch(/^\$2[aby]\$\d{2}\$/);
        // Property: hash should use minimum 12 rounds
        const rounds = parseInt(hash.split('$')[2]);
        expect(rounds).toBeGreaterThanOrEqual(12);
      }
    ), { numRuns: 100 });
  });
});
```

### Test Data Management

**User Test Data**
- Generate random users with various roles and school assignments
- Create test scenarios with multiple schools and user combinations
- Use factory patterns for consistent test data creation

**Session Test Data**
- Generate sessions with various expiration times
- Test with different session states (active, expired, invalid)
- Create concurrent session scenarios

**Security Test Data**
- Generate various password combinations for strength testing
- Create malicious input scenarios for security testing
- Test with edge cases and boundary conditions

### Continuous Integration

**Automated Testing**
- Run all tests on every commit and pull request
- Include both unit and property tests in CI pipeline
- Fail builds on any test failures

**Security Testing**
- Regular security scans of authentication code
- Dependency vulnerability checks
- Penetration testing of authentication endpoints

**Performance Testing**
- Load testing of authentication endpoints
- Session management performance under load
- Database query performance with large user bases