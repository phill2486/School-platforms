# Super Admin Setup - Fixed Guide

## Quick Start (Recommended)

### Option 1: PowerShell Script (Windows - Recommended)
```powershell
# Navigate to project directory
cd D:\School-platforms\school-platform

# Run PowerShell script
.\scripts\create-super-admin.ps1
```

### Option 2: Batch Script (Windows Command Prompt)
```cmd
# Navigate to project directory
cd D:\School-platforms\school-platform

# Run batch script
scripts\create-super-admin.bat
```

### Option 3: Direct Node.js (Cross-platform)
```bash
# Navigate to project directory
cd D:\School-platforms\school-platform

# Run Node.js script directly
node scripts/create-super-admin-simple.js
```

## Environment Variables (PowerShell)

If you prefer to set environment variables manually in PowerShell:

```powershell
# Set environment variables (PowerShell syntax)
$env:EMAIL = "kirabamarkphillip@gmail.com"
$env:PASSWORD = "Phill#123"
$env:NAME = "Mark"

# Run the script
node scripts/create-super-admin-simple.js

# Clear variables (optional)
Remove-Item Env:EMAIL
Remove-Item Env:PASSWORD  
Remove-Item Env:NAME
```

## Environment Variables (Command Prompt)

For Windows Command Prompt:

```cmd
set EMAIL=kirabamarkphillip@gmail.com
set PASSWORD=Phill#123
set NAME=Mark
node scripts/create-super-admin-simple.js
```

## Troubleshooting

### Issue 1: PowerShell Environment Variable Error
**Error**: `EMAIL=kirabamarkphillip@gmail.com : The term 'EMAIL=kirabamarkphillip@gmail.com' is not recognized`

**Solution**: Use PowerShell syntax instead of bash syntax:
```powershell
# ❌ Wrong (bash syntax)
EMAIL=kirabamarkphillip@gmail.com PASSWORD=Phill#123 NAME=Mark node scripts/create-super-admin-simple.js

# ✅ Correct (PowerShell syntax)
$env:EMAIL = "kirabamarkphillip@gmail.com"
$env:PASSWORD = "Phill#123"
$env:NAME = "Mark"
node scripts/create-super-admin-simple.js
```

### Issue 2: DATABASE_URL Not Found
**Error**: `DATABASE_URL environment variable is not set`

**Solution**: Ensure `.env` file exists and contains:
```env
DATABASE_URL=mysql://root:@localhost:3306/school_platform
```

### Issue 3: Password Validation Failed
**Error**: `Password must contain at least one number`

**Requirements**:
- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)  
- At least one number (0-9)

**Example valid passwords**:
- `Phill#123` ✅
- `SecurePass1` ✅
- `MyPassword2024!` ✅

### Issue 4: Database Connection Failed
**Error**: `Database connection failed`

**Solutions**:
1. Ensure MySQL is running on localhost:3306
2. Verify database `school_platform` exists
3. Check database credentials in `.env` file
4. Test connection: `mysql -u root -p school_platform`

### Issue 5: Module Not Found
**Error**: `Cannot find module 'mysql2'`

**Solution**: Install dependencies:
```bash
npm install
```

## Database Setup

If you haven't set up the database yet:

```sql
-- Connect to MySQL
mysql -u root -p

-- Create database
CREATE DATABASE school_platform;

-- Use database
USE school_platform;

-- Run migrations (from project directory)
```

```bash
# Run database migrations
npm run migrate  # or your migration command
```

## Verification

After creating the super admin:

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to admin login**:
   ```
   http://localhost:3000/admin/login
   ```

3. **Login with credentials**:
   - Email: `kirabamarkphillip@gmail.com`
   - Password: `Phill#123`

4. **Verify access**:
   - Should redirect to admin dashboard
   - Should see all schools and admin features
   - Role should show as "super_admin"

## Security Notes

- Store credentials securely
- Change password after first login
- This account has full system access
- Consider using environment variables for production

## Next Steps

1. ✅ Create super admin user
2. 🔄 Start development server (`npm run dev`)
3. 🔄 Login to admin dashboard
4. 🔄 Test admin functionality
5. 🔄 Create additional admin users if needed