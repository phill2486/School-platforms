# NextAuth.js Configuration Guide

This document explains the NextAuth.js authentication setup for the school platform admin system.

## Overview

The authentication system uses NextAuth.js v4 with:
- **Credentials Provider**: Email/password authentication
- **JWT Strategy**: Stateless authentication with JWT tokens
- **MySQL Database**: User credentials stored in MySQL
- **Role-Based Access**: Three-tier role system (super_admin, school_admin, editor)
- **School Context**: Automatic school-based data isolation

## Architecture

```
┌─────────────────┐
│  Client Browser │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│  NextAuth.js API Routes     │
│  /api/auth/[...nextauth]    │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Authentication Config      │
│  lib/auth/config.ts         │
└────────┬────────────────────┘
         │
         ├──────────────┬──────────────┐
         ▼              ▼              ▼
┌──────────────┐ ┌──────────┐ ┌──────────────┐
│ Credentials  │ │ Password │ │   Database   │
│  Provider    │ │ Verifier │ │   (MySQL)    │
└──────────────┘ └──────────┘ └──────────────┘
```

## Configuration Files

### 1. NextAuth Configuration (`lib/auth/config.ts`)

Main configuration file that defines:
- Authentication providers (credentials)
- Session strategy (JWT)
- Callbacks for custom fields
- Custom pages (login, error)

### 2. API Route Handler (`app/api/auth/[...nextauth]/route.ts`)

Next.js App Router API route that handles all authentication requests:
- `GET /api/auth/session` - Get current session
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/signout` - Sign out
- `GET /api/auth/csrf` - Get CSRF token
- `GET /api/auth/providers` - Get available providers

### 3. Type Definitions (`types/next-auth.d.ts`)

TypeScript type extensions for NextAuth to include custom fields:
- `role`: User role (super_admin, school_admin, editor)
- `school_id`: Associated school ID

### 4. Session Utilities (`lib/auth/session.ts`)

Helper functions for server-side session management:
- `getSession()` - Get current session
- `getCurrentUser()` - Get current user
- `requireAuth()` - Require authentication
- `requireRole()` - Require specific role
- `canAccessSchool()` - Check school access

## Environment Variables

Add these to your `.env.local` file:

```bash
# NextAuth.js Configuration
NEXTAUTH_SECRET=your_secret_here_generate_with_openssl_rand_base64_32
NEXTAUTH_URL=http://localhost:3000

# Database Configuration (already configured)
DATABASE_URL=mysql://user:password@localhost:3306/school_platform
```

### Generating NEXTAUTH_SECRET

```bash
# Using OpenSSL
openssl rand -base64 32

# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Authentication Flow

### 1. User Login

```typescript
// Client-side login
import { signIn } from 'next-auth/react';

const result = await signIn('credentials', {
  email: 'admin@example.com',
  password: 'SecurePass123',
  redirect: false,
});

if (result?.error) {
  console.error('Login failed:', result.error);
} else {
  console.log('Login successful');
}
```

### 2. Server-Side Session Access

```typescript
// In Server Components
import { getCurrentUser } from '@/lib/auth';

export default async function AdminPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect('/admin/login');
  }
  
  return <div>Welcome, {user.name}!</div>;
}
```

### 3. API Route Protection

```typescript
// In API routes
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    
    // User is authenticated
    return Response.json({ user });
  } catch (error) {
    return Response.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
}
```

### 4. Role-Based Access

```typescript
// Check user role
import { requireRole, isSuperAdmin } from '@/lib/auth';

// Require specific role
const user = await requireRole('super_admin');

// Check role without throwing
if (await isSuperAdmin()) {
  // Show admin features
}
```

### 5. School Context Access

```typescript
// Check school access
import { canAccessSchool, requireSchoolAccess } from '@/lib/auth';

// Check access without throwing
const hasAccess = await canAccessSchool('school_123');

// Require access (throws if denied)
const user = await requireSchoolAccess('school_123');
```

## Session Structure

The session object contains:

```typescript
{
  user: {
    id: string;           // User ID
    email: string;        // User email
    name: string;         // User name
    role: string;         // User role (super_admin, school_admin, editor)
    school_id: string;    // Associated school ID
  },
  expires: string;        // Session expiration timestamp
}
```

## JWT Token Structure

JWT tokens include:

```typescript
{
  id: string;           // User ID
  email: string;        // User email
  name: string;         // User name
  role: string;         // User role
  school_id: string;    // Associated school ID
  iat: number;          // Issued at timestamp
  exp: number;          // Expiration timestamp
  jti: string;          // JWT ID
}
```

## Security Features

### 1. Password Security
- Bcrypt hashing with 12 rounds
- Password strength validation
- Generic error messages to prevent user enumeration

### 2. Session Security
- JWT tokens with 24-hour expiration
- Secure session cookies (httpOnly, secure, sameSite)
- CSRF protection built into NextAuth.js

### 3. Role-Based Access Control
- Three-tier role system
- School-based data isolation
- Permission checks at multiple levels

### 4. Database Security
- Parameterized queries to prevent SQL injection
- Connection pooling for performance
- Inactive user account handling

## Client-Side Usage

### Using the SessionProvider

Wrap your app with the SessionProvider:

```typescript
// app/layout.tsx
import { SessionProvider } from 'next-auth/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
```

### Using the useSession Hook

```typescript
'use client';

import { useSession } from 'next-auth/react';

export default function UserProfile() {
  const { data: session, status } = useSession();
  
  if (status === 'loading') {
    return <div>Loading...</div>;
  }
  
  if (status === 'unauthenticated') {
    return <div>Please sign in</div>;
  }
  
  return (
    <div>
      <p>Welcome, {session.user.name}!</p>
      <p>Role: {session.user.role}</p>
      <p>School: {session.user.school_id}</p>
    </div>
  );
}
```

## Testing

### Manual Testing

1. Start the development server:
```bash
npm run dev
```

2. Navigate to the login page:
```
http://localhost:3000/admin/login
```

3. Test with a user account from the database

### Integration Testing

```typescript
// Example test
import { authOptions } from '@/lib/auth/config';

describe('NextAuth Configuration', () => {
  it('should authenticate valid credentials', async () => {
    const provider = authOptions.providers[0];
    // Test authentication logic
  });
  
  it('should reject invalid credentials', async () => {
    // Test rejection logic
  });
});
```

## Troubleshooting

### Common Issues

1. **"NEXTAUTH_SECRET is not set"**
   - Add NEXTAUTH_SECRET to your .env.local file
   - Generate a secure secret using OpenSSL or Node.js

2. **"Database connection failed"**
   - Check DATABASE_URL in .env.local
   - Ensure MySQL server is running
   - Verify database credentials

3. **"Invalid email or password"**
   - Check if user exists in database
   - Verify user is_active = TRUE
   - Ensure password is correctly hashed

4. **Session not persisting**
   - Check NEXTAUTH_URL matches your domain
   - Verify cookies are enabled in browser
   - Check for CORS issues

### Debug Mode

Enable debug mode in development:

```typescript
// lib/auth/config.ts
export const authOptions: NextAuthOptions = {
  // ...
  debug: true, // Enable debug logging
};
```

## Next Steps

After setting up NextAuth.js:

1. ✅ Create admin login page (Task 10.1)
2. ✅ Implement authentication middleware (Task 7.1)
3. ✅ Add role-based UI components (Task 6.1)
4. ✅ Create admin dashboard (Task 10.2)
5. ✅ Implement password reset (Task 11.1)

## References

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [NextAuth.js with App Router](https://next-auth.js.org/configuration/nextjs#in-app-directory)
- [Credentials Provider](https://next-auth.js.org/providers/credentials)
- [JWT Strategy](https://next-auth.js.org/configuration/options#session)
