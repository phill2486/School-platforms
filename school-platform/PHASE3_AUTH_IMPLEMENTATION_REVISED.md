# Phase 3: Admin Authentication System - Revised Implementation Plan

## Executive Summary

This document provides a **corrected implementation approach** for the Admin Authentication System that properly integrates with the existing Phase 2 database architecture. The original plan contained architectural conflicts that would have introduced incompatible dependencies and broken the existing repository pattern.

## Architectural Conflicts Identified

### 1. Non-existent MySQL Adapter Package
The original plan referenced `@next-auth/mysql-adapter`, which **does not exist** in the npm registry:
```bash
npm ERR! 404 Not Found - GET https://registry.npmjs.org/@next-auth/mysql-adapter
```

### 2. Database Session Strategy Conflicts
The original plan used NextAuth.js database sessions with a custom adapter, which conflicts with:
- Existing repository pattern in `lib/db/repositories.ts`
- Custom MySQL connection pooling in `lib/db/connection.ts`
- Zod validation schemas in `lib/db/validation.ts`

### 3. ORM Introduction Risk
Introducing Prisma or other ORM adapters would:
- Duplicate the existing database layer
- Conflict with the repository pattern
- Break existing Phase 2 functionality
- Require complete database layer refactoring

## Corrected Architecture

### Core Principles
1. **Use NextAuth.js with Credentials Provider ONLY**
2. **Maintain existing repository + validation architecture**
3. **Use JWT sessions instead of database sessions**
4. **Leverage existing UserRepository for authentication**
5. **Preserve all Phase 2 database functionality**

### Authentication Flow
```mermaid
sequenceDiagram
    participant U as User
    participant L as Login Page
    participant N as NextAuth
    participant R as UserRepository
    participant D as MySQL Database
    
    U->>L: Enter credentials
    L->>N: Submit login
    N->>R: UserRepository.getByEmail()
    R->>D: Query users table
    D-->>R: User data
    R-->>N: User object
    N->>N: Verify password (bcrypt)
    N->>N: Create JWT session
    N-->>L: Authentication success
    L->>U: Redirect to dashboard
```

### Session Structure
```typescript
interface AuthSession {
  user: {
    id: string;        // Required for user identification
    email: string;     // User email
    name: string;      // User display name
    role: string;      // super_admin | school_admin | editor
    school_id: string; // CRITICAL: Multi-tenant isolation
  };
  expires: string;
}
```

## Revised Dependencies

### Correct Package List
```json
{
  "dependencies": {
    "next-auth": "^4.24.13",     // ✓ Already installed
    "bcryptjs": "^3.0.3",        // ✓ Already installed
    "mysql2": "^3.19.1",         // ✓ Already installed
    "zod": "^4.3.6"              // ✓ Already installed
  }
}
```

### Removed Dependencies
- ❌ `@next-auth/mysql-adapter` (does not exist)
- ❌ `@next-auth/prisma-adapter` (conflicts with repository pattern)
- ❌ `prisma` (would duplicate database layer)

## Implementation Components

### 1. NextAuth.js Configuration (Corrected)
```typescript
// lib/auth/config.ts
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { UserRepository } from '@/lib/db/repositories';
import { verifyPassword } from './password';

export const authOptions: NextAuthOptions = {
  // Use JWT sessions (not database sessions)
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },

  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Use existing UserRepository
        const users = await UserRepository.getAllByEmail(credentials.email);
        
        for (const user of users) {
          const isValid = await verifyPassword(
            credentials.password, 
            user.password_hash
          );
          
          if (isValid && user.is_active) {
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
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.school_id = user.school_id;
      }
      return token;
    },
    
    async session({ session, token }) {
      if (token) {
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

### 2. User Authentication Service
```typescript
// lib/auth/service.ts
import { UserRepository } from '@/lib/db/repositories';
import { hashPassword, verifyPassword } from './password';
import { CreateUser } from '@/lib/db/validation';

export class AuthService {
  static async validateCredentials(email: string, password: string) {
    const users = await UserRepository.getAllByEmail(email);
    
    for (const user of users) {
      if (user.is_active && await verifyPassword(password, user.password_hash)) {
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

  static async createUser(userData: CreateUser) {
    const passwordHash = await hashPassword(userData.password);
    return UserRepository.create({
      ...userData,
      password_hash: passwordHash,
    });
  }
}
```

### 3. School Context Middleware
```typescript
// middleware.ts
import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;
    
    // Protect admin routes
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

### 4. School Context Hook
```typescript
// lib/auth/hooks.ts
import { useSession } from 'next-auth/react';

export function useSchoolContext() {
  const { data: session } = useSession();
  
  return {
    schoolId: session?.user?.school_id,
    role: session?.user?.role,
    canAccessSchool: (schoolId: string) => {
      if (session?.user?.role === 'super_admin') return true;
      return session?.user?.school_id === schoolId;
    },
    isAdmin: () => ['super_admin', 'school_admin'].includes(session?.user?.role || ''),
    isSuperAdmin: () => session?.user?.role === 'super_admin',
  };
}
```

## Multi-Tenant Data Isolation

### Repository Extensions
All admin queries must automatically filter by school context:

```typescript
// lib/db/repositories/admin.ts
export const AdminRepository = {
  async getSchoolData(schoolId: string, userRole: string) {
    // Super admin can access any school
    if (userRole === 'super_admin') {
      return schoolId ? 
        await SchoolRepository.getById(schoolId) :
        await SchoolRepository.getAll();
    }
    
    // Other roles restricted to their school
    return await SchoolRepository.getById(schoolId);
  },

  async getFilteredPrograms(schoolId: string, userRole: string) {
    if (userRole === 'super_admin' && !schoolId) {
      throw new Error('Super admin must select a school');
    }
    
    return await ProgramRepository.getBySchoolId(schoolId);
  }
};
```

### Query Filtering Helper
```typescript
// lib/auth/context.ts
export function createSchoolFilter(session: AuthSession) {
  return {
    schoolId: session.user.school_id,
    canAccessAllSchools: session.user.role === 'super_admin',
    
    filterQuery<T>(query: Promise<T[]>, schoolId?: string): Promise<T[]> {
      if (session.user.role === 'super_admin') {
        return query; // Super admin can access all data
      }
      
      // Filter by user's school_id for other roles
      return query.then(results => 
        results.filter((item: any) => item.school_id === session.user.school_id)
      );
    }
  };
}
```

## Revised Implementation Tasks

### Phase 3.1: Core Authentication Setup
1. **Update NextAuth.js configuration**
   - Remove database adapter references
   - Configure JWT sessions
   - Set up credentials provider with UserRepository

2. **Create authentication service**
   - Integrate with existing UserRepository
   - Implement credential validation
   - Add user creation methods

3. **Set up middleware protection**
   - Protect `/admin/*` routes
   - Implement role-based access control
   - Add school context validation

### Phase 3.2: Admin Interface
1. **Create admin login page**
   - Build login form with NextAuth.js
   - Add error handling and validation
   - Style with existing Tailwind setup

2. **Build admin dashboard**
   - Create protected dashboard layout
   - Implement school context switching (super admin)
   - Add role-based navigation

3. **Add user management**
   - Create user CRUD interface
   - Implement password reset functionality
   - Add audit logging

### Phase 3.3: Integration & Testing
1. **Wire with existing infrastructure**
   - Ensure compatibility with Phase 2 database
   - Test multi-tenant data isolation
   - Verify repository pattern integration

2. **Security hardening**
   - Implement rate limiting
   - Add CSRF protection
   - Set up audit logging

3. **Property-based testing**
   - Test authentication properties
   - Validate school context isolation
   - Test role-based access control

## Compatibility Guarantees

### What Remains Unchanged
- ✅ Public school routes (`/[School]/*`)
- ✅ Theme rendering system
- ✅ Database schema from Phase 2
- ✅ Repository pattern in `lib/db/repositories.ts`
- ✅ Validation schemas in `lib/db/validation.ts`
- ✅ Connection pooling in `lib/db/connection.ts`
- ✅ Static data fallback mechanisms

### What Gets Added
- ➕ JWT-based authentication
- ➕ Admin routes (`/admin/*`)
- ➕ User management interface
- ➕ Role-based access control
- ➕ School context isolation
- ➕ Authentication middleware

## Migration Path

### From Current State
1. **Remove conflicting code**
   - Delete `lib/auth/mysql-adapter.ts`
   - Remove database session configuration
   - Clean up NextAuth.js config

2. **Implement corrected approach**
   - Configure JWT sessions
   - Set up credentials provider
   - Create authentication service

3. **Test integration**
   - Verify existing functionality works
   - Test new authentication flows
   - Validate multi-tenant isolation

## Security Considerations

### Password Security
- ✅ bcrypt hashing (minimum 12 rounds)
- ✅ Password strength validation
- ✅ Secure password reset tokens

### Session Security
- ✅ JWT tokens with proper expiration
- ✅ Secure cookie configuration
- ✅ CSRF protection via NextAuth.js

### Multi-Tenant Security
- ✅ Automatic school_id filtering
- ✅ Role-based access control
- ✅ Cross-school access prevention

## Conclusion

This revised implementation plan:

1. **Eliminates architectural conflicts** with the existing Phase 2 system
2. **Maintains the repository pattern** and database layer
3. **Uses only existing, proven dependencies**
4. **Provides secure, multi-tenant authentication**
5. **Integrates seamlessly** with the current codebase

The corrected approach ensures that authentication is added as a **layer on top** of the existing system rather than replacing or conflicting with the established architecture.