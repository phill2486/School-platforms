# Super Admin Access Guide

## Overview

This guide provides step-by-step instructions for setting up and accessing the super admin dashboard in the multi-tenant school platform. Super admins have cross-school access and can manage all schools in the system.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Creating Super Admin User](#creating-super-admin-user)
4. [Login Process](#login-process)
5. [Super Admin Features](#super-admin-features)
6. [Troubleshooting](#troubleshooting)
7. [Security Considerations](#security-considerations)

## Prerequisites

Before setting up super admin access, ensure you have:

- Database connection configured and working
- All migrations completed (especially users table)
- NextAuth.js environment variables set
- Node.js and npm/yarn installed

### Required Environment Variables

```bash
# Database
DATABASE_URL="mysql://user:password@localhost:3306/school_platform"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## Database Setup

### 1. Run Database Migrations

Ensure all required tables exist by running the migrations:

```bash
# Navigate to the project directory
cd school-platform

# Run users table migration
npx ts-node lib/db/migrations/003_add_users_table.ts

# Run NextAuth tables migration
npx ts-node lib/db/migrations/004_add_nextauth_tables.ts

# Run NextAuth user fields migration
npx ts-node lib/db/migrations/005_add_nextauth_user_fields.ts
```

### 2. Verify Database Schema

Check that the users table exists with the correct structure:

```sql
DESCRIBE users;
```

Expected columns:
- `id` (VARCHAR(50), PRIMARY KEY)
- `school_id` (VARCHAR(50), NOT NULL)
- `email` (VARCHAR(255), NOT NULL)
- `emailVerified` (DATETIME, NULL)
- `password_hash` (VARCHAR(255), NOT NULL)
- `role` (ENUM: 'super_admin', 'school_admin', 'editor')
- `name` (VARCHAR(255), NOT NULL)
- `image` (VARCHAR(255), NULL)
- `is_active` (BOOLEAN, DEFAULT TRUE)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Creating Super Admin User

### Method 1: Using TypeScript Script (Recommended)

Create a super admin user using the TypeScript script:

```bash
# Using ts-node (recommended)
npx ts-node scripts/create-super-admin.ts

# Or using the simple JavaScript version
node scripts/create-super-admin-simple.js
```

**Interactive Mode:**
The script will prompt you for:
- Email address
- Password (hidden input)
- Full name

**Environment Variable Mode:**
```bash
EMAIL=admin@schoolplatform.com PASSWORD=SuperAdmin123! NAME="System Administrator" npx ts-node scripts/create-super-admin.ts
```

### Method 2: Using Node.js Script (Alternative)

If you prefer not to use TypeScript, use the simple JavaScript version:

```bash
node scripts/create-super-admin-simple.js
```

This version works with plain Node.js and doesn't require TypeScript compilation.

### Method 2: Direct Database Insert

If you prefer direct SQL, use this query:

```sql
-- First, ensure you have a system school entry
INSERT IGNORE INTO schools (
  id, name, type, city, theme_id, tagline, about,
  primary_color, secondary_color, logo, hero_image,
  email, phone, address
) VALUES (
  'system',
  'System Administration',
  'primary',
  'Kampala',
  'theme1',
  'Platform Management',
  'System administration school for super admins',
  '#1e40af',
  '#3b82f6',
  '/images/system-logo.png',
  '/images/system-hero.jpg',
  'admin@schoolplatform.com',
  '+256-XXX-XXXXXX',
  'System Address'
);

-- Create super admin user
INSERT INTO users (
  id,
  school_id,
  email,
  password_hash,
  role,
  name,
  is_active
) VALUES (
  CONCAT('user_', UNIX_TIMESTAMP(), '_', SUBSTRING(MD5(RAND()), 1, 9)),
  'system',
  'admin@schoolplatform.com',
  '$2a$12$YOUR_HASHED_PASSWORD_HERE', -- Use bcrypt to hash your password
  'super_admin',
  'System Administrator',
  TRUE
);
```

### Password Requirements

Super admin passwords must meet these requirements:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter  
- At least one number

Example strong passwords:
- `SuperAdmin123!`
- `Platform2024#`
- `SchoolMgmt456$`

## Login Process

### 1. Access the Admin Login Page

Navigate to: `http://localhost:3000/admin/login`

### 2. Enter Credentials

- **Email**: The email address you created for the super admin
- **Password**: The password you set during user creation

### 3. Authentication Flow

The system will:
1. Validate credentials against the users table
2. Verify the password using bcrypt
3. Create a JWT session with role and school context
4. Redirect to the admin dashboard

### 4. Successful Login

After successful authentication, you'll be redirected to:
`http://localhost:3000/admin/dashboard`

## Super Admin Features

### Cross-School Access

Super admins have unique privileges:

1. **School Selector**: Access a dropdown in the top bar to switch between schools
2. **All Schools View**: Can view and manage content for any school
3. **System Administration**: Access to system-wide settings and user management

### Available Admin Sections

- **Dashboard**: Overview of all schools and system metrics
- **Programs Manager**: Add/edit/delete programs for any school
- **Events Manager**: Manage events and news for any school  
- **Gallery Manager**: Upload and organize images for any school
- **Admissions Dashboard**: View form submissions across all schools
- **School Settings**: Edit school profiles, colors, logos, and contact info
- **User Management**: Create and manage admin users for all schools

### Role-Based Permissions

Super admins can perform all actions:
- ✅ MANAGE_PROGRAMS
- ✅ MANAGE_EVENTS  
- ✅ MANAGE_GALLERY
- ✅ MANAGE_SCHOOL_SETTINGS
- ✅ MANAGE_ADMISSIONS
- ✅ VIEW_CONTACTS
- ✅ MANAGE_USERS
- ✅ MANAGE_ALL_SCHOOLS
- ✅ SYSTEM_ADMIN
- ✅ CROSS_SCHOOL_ACCESS

## Troubleshooting

### Script Execution Issues

**Problem**: "Cannot find module" errors when running scripts
**Solutions**:

1. **Use the TypeScript version with ts-node**:
   ```bash
   npx ts-node scripts/create-super-admin.ts
   ```

2. **Use the simple JavaScript version**:
   ```bash
   node scripts/create-super-admin-simple.js
   ```

3. **Install missing dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Check Node.js version** (requires Node.js 16+):
   ```bash
   node --version
   ```

**Problem**: TypeScript compilation errors
**Solutions**:
1. Ensure TypeScript is installed: `npm install -g typescript`
2. Use ts-node: `npm install -g ts-node`
3. Use the JavaScript version instead

### Login Issues

**Problem**: "Invalid email or password" error
**Solutions**:
1. Verify the email exists in the users table
2. Check that `is_active = TRUE`
3. Ensure password was hashed correctly with bcrypt
4. Verify role is set to 'super_admin'

**Problem**: "Authentication required" error
**Solutions**:
1. Check NextAuth.js configuration
2. Verify NEXTAUTH_SECRET is set
3. Clear browser cookies and try again
4. Check server logs for detailed errors

### Database Connection Issues

**Problem**: Cannot connect to database
**Solutions**:
1. Verify DATABASE_URL environment variable
2. Check database server is running
3. Ensure database and tables exist
4. Test connection with a simple query

### Permission Issues

**Problem**: Access denied to certain features
**Solutions**:
1. Verify user role is 'super_admin' in database
2. Check RBAC permissions in `lib/auth/rbac.ts`
3. Ensure session contains correct role information
4. Clear session and login again

### School Selector Not Showing

**Problem**: Cannot switch between schools
**Solutions**:
1. Verify multiple schools exist in database
2. Check user role is 'super_admin'
3. Ensure AdminTopBar component is receiving availableSchools prop
4. Check browser console for JavaScript errors

## Security Considerations

### Password Security

- Use strong, unique passwords for super admin accounts
- Consider implementing password rotation policies
- Store passwords using bcrypt with minimum 12 salt rounds
- Never store plain text passwords

### Access Control

- Limit the number of super admin accounts
- Regularly audit super admin access logs
- Implement session timeouts (currently 24 hours)
- Use HTTPS in production environments

### Database Security

- Use database connection pooling
- Implement proper SQL injection prevention
- Regular database backups
- Restrict database access to application servers only

### Session Management

- JWT tokens are signed with NEXTAUTH_SECRET
- Sessions expire after 24 hours of inactivity
- Tokens include role and school context for authorization
- Logout properly destroys session tokens

## Additional Resources

### Related Files

- **Authentication Config**: `lib/auth/config.ts`
- **Password Utilities**: `lib/auth/password.ts`
- **RBAC System**: `lib/auth/rbac.ts`
- **User Repository**: `lib/db/repositories.ts`
- **Database Schema**: `lib/db/schema.ts`
- **Login Page**: `app/admin/login/page.tsx`
- **Admin Layout**: `app/admin/layout.tsx`

### Testing Authentication

Run the authentication tests to verify the system:

```bash
npm test lib/auth/__tests__/
```

### Development vs Production

**Development**:
- Debug mode enabled in NextAuth.js
- Detailed error messages
- Local database connection

**Production**:
- Disable debug mode
- Use environment-specific secrets
- Implement proper logging and monitoring
- Use secure database connections (SSL)

---

**Last Updated**: March 2026  
**Version**: 1.0  
**Maintainer**: School Platform Development Team