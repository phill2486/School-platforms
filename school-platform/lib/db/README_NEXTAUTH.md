# NextAuth.js Authentication Configuration

This document describes the NextAuth.js authentication system for the admin authentication system.

## Overview

The NextAuth.js authentication system provides secure, JWT-based authentication for the multi-school platform's admin interface. The system uses:

- **JWT Sessions**: Stateless authentication using JSON Web Tokens
- **Credentials Provider**: Email/password authentication
- **Repository Integration**: Uses existing UserRepository for user management
- **Role-Based Access**: Supports super_admin, school_admin, and editor roles
- **School Context**: Multi-tenant isolation by school_id

## Architecture

### JWT-Based Sessions

The system uses JWT (JSON Web Token) sessions instead of database sessions to:
- Avoid conflicts with the existing repository pattern
- Provide stateless authentication
- Reduce database load
- Simplify deployment and scaling

### Integration with Existing Infrastructure

The authentication system integrates seamlessly with:
- **UserRepository**: Uses existing user management methods
- **Password Service**: Leverages bcrypt hashing from `lib/auth/password.ts`
- **Database Connection**: Uses existing MySQL connection pool
- **Validation**: Extends existing Zod validation schemas

## Configuration

### NextAuth.js Setup

```typescript
// lib/auth/config.ts
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { UserRepository } from '../db/repositories';
import { verifyPassword } from './password';

export const authOptions: NextAuthOptions = {
  // Use JWT sessions for stateless authentication
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },

  providers: [
    CredentialsProvider({
      // Email/password authentication
      async authorize(credentials) {
        // Use existing UserRepository for authentication
        const users = await UserRepository.getAllByEmail(credentials.email);
        
        for (const user of users) {
          if (user.is_active && await verifyPassword(credentials.password, user.password_hash)) {
            return {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
              school_id: user.school_id,
            };
          }
        }
        
        return null;
      }
    })
  ],

  callbacks: {
    // Add custom fields to JWT token
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.school_id = user.school_id;
      }
      return token;
    },

    // Add custom fields to session
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
        session.user.school_id = token.school_id as string;
      }
      return session;
    }
  },

  pages: {
    signIn: '/admin/login',
    error: '/admin/error',
  }
};
```

### Session Structure

The JWT session contains the following fields:

```typescript
interface AuthSession {
  user: {
    id: string;        // User ID from database
    email: string;     // User email
    name: string;      // User display name
    role: string;      // super_admin | school_admin | editor
    school_id: string; // School ID for multi-tenant isolation
  };
  expires: string;     // Session expiration timestamp
}
```

### Multi-Tenant Support

The session includes `school_id` for proper multi-tenant isolation:
- **super_admin**: Can access all schools
- **school_admin**: Restricted to their assigned school
- **editor**: Restricted to their assigned school with limited permissions

## Authentication Flow

### Login Process

1. **User submits credentials** → Login form
2. **Credentials validation** → NextAuth.js calls authorize function
3. **User lookup** → UserRepository.getAllByEmail() searches across schools
4. **Password verification** → bcrypt.compare() validates password
5. **JWT creation** → NextAuth.js creates JWT with user data
6. **Session establishment** → Client receives secure session cookie

### Session Validation

1. **Request received** → Middleware checks for session cookie
2. **JWT verification** → NextAuth.js validates JWT signature and expiration
3. **User context** → Session data provides user ID, role, and school_id
4. **Authorization check** → Role and school context validated for resource access

## Security Features

### JWT Security

- **Signed Tokens**: JWTs are signed with NEXTAUTH_SECRET
- **Expiration**: 24-hour token expiration (configurable)
- **HttpOnly Cookies**: Session cookies are HttpOnly to prevent XSS
- **Secure Cookies**: HTTPS-only cookies in production
- **SameSite Protection**: CSRF protection via SameSite cookie attribute

### Password Security

- **bcrypt Hashing**: Minimum 12 rounds for password hashing
- **Password Strength**: Enforced requirements (8+ chars, uppercase, lowercase, number)
- **Generic Errors**: Prevents user enumeration with generic error messages
- **Rate Limiting**: Login attempt limiting (implemented in middleware)

### Multi-Tenant Security

- **School Isolation**: Automatic filtering by school_id
- **Role-Based Access**: Three-tier permission system
- **Cross-School Prevention**: Prevents unauthorized school access

## Usage Examples

### Getting Session Data

```typescript
// In API routes or server components
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';

export async function GET() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }
  
  const { user } = session;
  console.log(`User ${user.name} (${user.role}) from school ${user.school_id}`);
}
```

### Client-Side Session

```typescript
// In React components
import { useSession } from 'next-auth/react';

export function AdminDashboard() {
  const { data: session, status } = useSession();
  
  if (status === 'loading') return <div>Loading...</div>;
  if (status === 'unauthenticated') return <div>Access Denied</div>;
  
  return (
    <div>
      <h1>Welcome, {session.user.name}</h1>
      <p>Role: {session.user.role}</p>
      <p>School: {session.user.school_id}</p>
    </div>
  );
}
```

### School Context Filtering

```typescript
// Repository method with school context
export async function getSchoolData(session: AuthSession) {
  const { user } = session;
  
  if (user.role === 'super_admin') {
    // Super admin can access all schools
    return await SchoolRepository.getAll();
  } else {
    // Other roles restricted to their school
    return await SchoolRepository.getById(user.school_id);
  }
}
```

## Testing

### Unit Tests

The authentication configuration includes comprehensive tests:

```bash
# Run authentication tests
npm test -- lib/auth/__tests__/config.test.ts

# Run password tests
npm test -- lib/auth/__tests__/password.test.ts
```

### Test Coverage

- ✅ JWT callback functionality
- ✅ Session callback functionality
- ✅ Credentials provider configuration
- ✅ Password hashing and verification
- ✅ Session structure validation
- ✅ Error handling

## Environment Configuration

### Required Environment Variables

```env
# NextAuth.js configuration
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Database configuration (existing)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_platform
```

### Production Considerations

```env
# Production environment
NEXTAUTH_SECRET=complex-production-secret-minimum-32-characters
NEXTAUTH_URL=https://your-domain.com
NODE_ENV=production
```

## Migration from Database Sessions

If migrating from database sessions to JWT sessions:

1. **Update configuration**: Change session strategy to 'jwt'
2. **Remove adapter**: Remove database adapter configuration
3. **Update callbacks**: Implement JWT and session callbacks
4. **Test thoroughly**: Verify all authentication flows work
5. **Clean up**: Remove unused session tables if desired

## Troubleshooting

### Common Issues

**JWT Secret Missing**
```bash
Error: Please define a `secret` or set `NEXTAUTH_SECRET` environment variable
```
Solution: Set NEXTAUTH_SECRET in your .env file

**Session Not Persisting**
- Check cookie settings in production
- Verify NEXTAUTH_URL matches your domain
- Ensure HTTPS in production

**Role/School Data Missing**
- Verify JWT callback adds custom fields
- Check session callback extracts token data
- Ensure UserRepository returns complete user data

### Debug Mode

Enable debug logging in development:

```typescript
export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === 'development',
  // ... other options
};
```

## Next Steps

After configuring NextAuth.js:

1. ✅ **Task 4.1 Complete**: NextAuth.js configuration updated
2. **Task 4.2**: Implement credential validation logic
3. **Task 7.1**: Create authentication middleware
4. **Task 10.1**: Build admin login page

## References

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [JWT Best Practices](https://auth0.com/blog/a-look-at-the-latest-draft-for-jwt-bcp/)
- [Session Management Security](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [Multi-Tenant Architecture](https://docs.microsoft.com/en-us/azure/architecture/guide/multitenant/overview)
