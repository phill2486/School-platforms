# Super Admin Setup Options

## Overview

There are multiple ways to create a super admin user for the school platform. Choose the method that works best for your environment.

## Option 1: TypeScript Script (Recommended)

**Best for**: Development environments with TypeScript support

```bash
npx ts-node scripts/create-super-admin.ts
```

**Advantages**:
- Full type safety
- Integrates with existing TypeScript codebase
- Uses the same imports as the main application

**Requirements**:
- Node.js 16+
- TypeScript installed (`npm install -g typescript`)
- ts-node installed (`npm install -g ts-node`)

## Option 2: Simple JavaScript Script

**Best for**: Production environments or when TypeScript is not available

```bash
node scripts/create-super-admin-simple.js
```

**Advantages**:
- No TypeScript compilation required
- Works with plain Node.js
- Self-contained with minimal dependencies
- Includes built-in .env file loading

**Requirements**:
- Node.js 16+
- bcryptjs and mysql2 packages (installed via `npm install`)

## Option 3: Manual SQL Method

**Best for**: Database administrators or when scripts don't work

```sql
-- 1. Create system school
INSERT IGNORE INTO schools (
  id, name, type, city, theme_id, tagline, about,
  primary_color, secondary_color, logo, hero_image,
  email, phone, address
) VALUES (
  'system', 'System Administration', 'primary', 'Kampala', 'theme1',
  'Platform Management', 'System administration school for super admins',
  '#1e40af', '#3b82f6', '/images/system-logo.png', '/images/system-hero.jpg',
  'admin@schoolplatform.com', '+256-XXX-XXXXXX', 'System Administration Office'
);

-- 2. Create super admin user (replace YOUR_HASHED_PASSWORD with bcrypt hash)
INSERT INTO users (
  id, school_id, email, password_hash, role, name, is_active
) VALUES (
  CONCAT('user_', UNIX_TIMESTAMP(), '_', SUBSTRING(MD5(RAND()), 1, 9)),
  'system', 'admin@schoolplatform.com', 'YOUR_HASHED_PASSWORD',
  'super_admin', 'System Administrator', TRUE
);
```

**Password Hashing**:
Use an online bcrypt generator or Node.js:
```javascript
const bcrypt = require('bcryptjs');
console.log(bcrypt.hashSync('YourPassword123!', 12));
```

## Troubleshooting

### "Cannot find module" Error

This error occurs when Node.js can't resolve the TypeScript imports. Solutions:

1. **Use the simple JavaScript version**:
   ```bash
   node scripts/create-super-admin-simple.js
   ```

2. **Install ts-node globally**:
   ```bash
   npm install -g ts-node
   npx ts-node scripts/create-super-admin.ts
   ```

3. **Use manual SQL method** (see Option 3 above)

### Database Connection Issues

1. **Check .env file exists** with correct DATABASE_URL
2. **Verify database is running** and accessible
3. **Test connection manually**:
   ```bash
   mysql -h localhost -u username -p database_name
   ```

### Permission Issues

1. **Check database user permissions**
2. **Ensure tables exist** (run migrations first)
3. **Verify environment variables** are loaded correctly

## Environment Setup

### Required Environment Variables

Create a `.env` file in the project root:

```bash
# Database
DATABASE_URL="mysql://username:password@localhost:3306/school_platform"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

### Database Migrations

Run these before creating users:

```bash
# TypeScript migrations
npx ts-node lib/db/migrations/001_initial_schema.ts
npx ts-node lib/db/migrations/002_seed_schools.ts
npx ts-node lib/db/migrations/003_add_users_table.ts
npx ts-node lib/db/migrations/004_add_nextauth_tables.ts
npx ts-node lib/db/migrations/005_add_nextauth_user_fields.ts
```

## Verification

After creating a super admin, verify the setup:

```bash
# TypeScript version
npx ts-node scripts/verify-super-admin.ts

# Or check manually in database
mysql> SELECT email, role, is_active FROM users WHERE role = 'super_admin';
```

## Quick Start Commands

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env
# Edit .env with your database credentials

# 3. Run migrations
npx ts-node lib/db/migrations/003_add_users_table.ts

# 4. Create super admin (choose one)
npx ts-node scripts/create-super-admin.ts
# OR
node scripts/create-super-admin-simple.js

# 5. Start development server
npm run dev

# 6. Login at http://localhost:3000/admin/login
```

## Support

If you encounter issues:

1. Check the full guide: `SUPER_ADMIN_ACCESS_GUIDE.md`
2. Review troubleshooting: `SUPER_ADMIN_QUICK_REFERENCE.md`
3. Verify database setup and migrations
4. Use the simple JavaScript version as fallback
5. Try manual SQL method if scripts fail

---

**Recommended Path**: Try Option 1 (TypeScript) first, fallback to Option 2 (JavaScript) if needed.