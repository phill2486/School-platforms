# Super Admin Quick Reference

## 🚀 Quick Setup

### 1. Create Super Admin
```bash
# Using npm script (recommended)
npm run create-super-admin

# Or TypeScript version with specific config
npx ts-node --project scripts/tsconfig.json scripts/create-super-admin.ts

# Or JavaScript version (fallback)
node scripts/create-super-admin-simple.js
```

### 2. Verify Setup
```bash
# Using npm script (recommended)
npm run verify-super-admin

# Or TypeScript version with specific config
npx ts-node --project scripts/tsconfig.json scripts/verify-super-admin.ts
```

### 3. Login
- URL: `http://localhost:3000/admin/login`
- Use credentials from step 1

## 📋 Default Credentials Template

```
Email: admin@schoolplatform.com
Password: SuperAdmin123!
Name: System Administrator
Role: super_admin
```

## 🔑 Password Requirements

- ✅ Minimum 8 characters
- ✅ At least one uppercase letter (A-Z)
- ✅ At least one lowercase letter (a-z)  
- ✅ At least one number (0-9)

## 🏫 Super Admin Permissions

| Feature | Access Level |
|---------|-------------|
| Cross-School Access | ✅ Full |
| School Selector | ✅ Available |
| Programs Management | ✅ All Schools |
| Events Management | ✅ All Schools |
| Gallery Management | ✅ All Schools |
| Admissions Dashboard | ✅ All Schools |
| School Settings | ✅ All Schools |
| User Management | ✅ System-wide |
| Contact Forms | ✅ All Schools |

## 🛠 Troubleshooting

### Login Issues
```bash
# Check user exists and is active
mysql> SELECT email, role, is_active FROM users WHERE email = 'your-email@domain.com';

# Verify password hash format
mysql> SELECT LENGTH(password_hash) FROM users WHERE email = 'your-email@domain.com';
# Should return 60 (bcrypt hash length)
```

### Database Issues
```bash
# Run migrations
npx ts-node lib/db/migrations/003_add_users_table.ts
npx ts-node lib/db/migrations/004_add_nextauth_tables.ts
npx ts-node lib/db/migrations/005_add_nextauth_user_fields.ts

# Check tables exist
mysql> SHOW TABLES LIKE '%users%';
mysql> SHOW TABLES LIKE '%schools%';
```

### Environment Variables
```bash
# Required in .env
DATABASE_URL="mysql://user:password@localhost:3306/school_platform"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `lib/auth/config.ts` | NextAuth.js configuration |
| `lib/auth/rbac.ts` | Role-based access control |
| `lib/auth/password.ts` | Password hashing utilities |
| `lib/db/repositories.ts` | Database access layer |
| `app/admin/login/page.tsx` | Login interface |
| `app/admin/layout.tsx` | Admin dashboard layout |

## 🔄 Common Commands

```bash
# Create super admin interactively (npm script - recommended)
npm run create-super-admin

# Create super admin interactively (TypeScript with config)
npx ts-node --project scripts/tsconfig.json scripts/create-super-admin.ts

# Create super admin interactively (JavaScript)
node scripts/create-super-admin-simple.js

# Create with environment variables (npm script)
EMAIL=admin@example.com PASSWORD=MyPass123! NAME="John Doe" npm run create-super-admin

# Create with environment variables (JavaScript)
EMAIL=admin@example.com PASSWORD=MyPass123! NAME="John Doe" node scripts/create-super-admin-simple.js

# Verify setup (npm script)
npm run verify-super-admin

# Verify setup (TypeScript with config)
npx ts-node --project scripts/tsconfig.json scripts/verify-super-admin.ts

# Check specific email (npm script)
EMAIL=admin@example.com npm run verify-super-admin

# Start development server
npm run dev

# Run authentication tests
npm test lib/auth/__tests__/
```

## 🌐 URLs

| Page | URL |
|------|-----|
| Admin Login | `http://localhost:3000/admin/login` |
| Admin Dashboard | `http://localhost:3000/admin/dashboard` |
| Programs Manager | `http://localhost:3000/admin/programs` |
| Events Manager | `http://localhost:3000/admin/events` |
| Gallery Manager | `http://localhost:3000/admin/gallery` |
| School Settings | `http://localhost:3000/admin/settings` |
| Admissions | `http://localhost:3000/admin/admissions` |

## 🔐 Security Notes

- Super admin accounts have full system access
- Use strong, unique passwords
- Limit number of super admin accounts
- Regular password rotation recommended
- All activities are logged for security
- Sessions expire after 24 hours
- Use HTTPS in production

## 📞 Support

If you encounter issues:

1. Check the full guide: `SUPER_ADMIN_ACCESS_GUIDE.md`
2. Run verification script: `node scripts/verify-super-admin.js`
3. Check server logs for detailed error messages
4. Verify database connection and migrations
5. Ensure all environment variables are set correctly

---

**Quick Start**: Run `npm run create-super-admin` or `node scripts/create-super-admin-simple.js` → Login at `/admin/login` → Access dashboard