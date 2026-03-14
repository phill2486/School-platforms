# Super Admin Setup Troubleshooting Guide

## 🚨 Current Issue: Module Resolution Error

The error you're experiencing is related to Node.js module resolution when using TypeScript with ts-node. Here are multiple solutions:

## ✅ **SOLUTION 1: Use npm scripts (Recommended)**

I've added npm scripts to your package.json that handle the TypeScript configuration properly:

```bash
# Create super admin using npm script
npm run create-super-admin

# Verify super admin using npm script  
npm run verify-super-admin
```

## ✅ **SOLUTION 2: Use the JavaScript version (Fallback)**

The JavaScript version doesn't have module resolution issues:

```bash
node scripts/create-super-admin-simple.js
```

## ✅ **SOLUTION 3: Use ts-node with specific config**

If you want to use ts-node directly:

```bash
npx ts-node --project scripts/tsconfig.json scripts/create-super-admin.ts
```

## ✅ **SOLUTION 4: Environment Variables Method**

Set environment variables and run the script:

```bash
# Using npm script
EMAIL=admin@schoolplatform.com PASSWORD=SuperAdmin123! NAME="System Administrator" npm run create-super-admin

# Using JavaScript version
EMAIL=admin@schoolplatform.com PASSWORD=SuperAdmin123! NAME="System Administrator" node scripts/create-super-admin-simple.js
```

## 🔧 **What I Fixed**

1. **Created `scripts/tsconfig.json`** - Specific TypeScript configuration for scripts
2. **Added npm scripts** - Proper ts-node execution with correct config
3. **Improved JavaScript version** - Better environment variable parsing
4. **Fixed module resolution** - Proper CommonJS configuration for scripts

## 📋 **Quick Start (Choose One)**

### Option A: Interactive Setup
```bash
npm run create-super-admin
```

### Option B: Environment Variables
```bash
EMAIL=admin@schoolplatform.com PASSWORD=SuperAdmin123! NAME="System Administrator" npm run create-super-admin
```

### Option C: JavaScript Fallback
```bash
node scripts/create-super-admin-simple.js
```

## 🔍 **Verification**

After creating the super admin, verify it worked:

```bash
npm run verify-super-admin
```

## 🌐 **Next Steps After Creation**

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Navigate to admin login:**
   ```
   http://localhost:3000/admin/login
   ```

3. **Login with your credentials**

4. **Access the dashboard:**
   ```
   http://localhost:3000/admin/dashboard
   ```

## 🛠 **If You Still Have Issues**

### Check Prerequisites:
```bash
# Check Node.js version (should be 16+)
node --version

# Check if dependencies are installed
npm install

# Check if .env file exists and has DATABASE_URL
cat .env | grep DATABASE_URL
```

### Database Issues:
```bash
# Test database connection
mysql -u your_username -p -h localhost school_platform

# Check if tables exist
mysql -u your_username -p school_platform -e "SHOW TABLES;"
```

### Environment Variables:
Make sure your `.env` file contains:
```bash
DATABASE_URL="mysql://user:password@localhost:3306/school_platform"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## 📞 **Support Options**

1. **Use the JavaScript version** - Most reliable fallback
2. **Use npm scripts** - Handles TypeScript configuration automatically
3. **Check the full guide** - `SUPER_ADMIN_ACCESS_GUIDE.md`
4. **Run verification** - `npm run verify-super-admin`

---

**Recommended**: Use `npm run create-super-admin` for the most reliable experience.