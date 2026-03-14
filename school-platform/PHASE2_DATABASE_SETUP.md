# Phase 2: Database Integration Setup Guide

**Date**: March 11, 2026  
**Status**: Database Schema & Configuration Complete  
**Scope**: MySQL database integration with migration scripts

---

## Overview

This guide explains the database integration for Phase 2, replacing all static data from `schools.ts` with dynamic database queries. The implementation includes:

- **Database Schema**: 8 tables with proper relationships and indexes
- **Zod Validation**: Runtime type safety for all entities
- **Connection Pool**: Efficient MySQL connection management
- **Repositories**: Type-safe data access layer
- **Migration Scripts**: Automated schema creation and data seeding
- **Environment Configuration**: Secure credential management

---

## Architecture

### Database Tables

```
schools (core school data)
├── programs (programs/departments)
├── events (events/news)
├── gallery (gallery images)
├── pages (dynamic page content)
├── contacts (contact submissions)
├── admins (school administrators)
└── themes (theme reference)
```

### Data Flow

```
Static Data (schools.ts)
    ↓
Migration Script (002_seed_schools.ts)
    ↓
Database Tables
    ↓
Repositories (SchoolRepository, etc.)
    ↓
Application Components
```

---

## Setup Instructions

### Step 1: Install Dependencies

```bash
cd school-platform

# Install MySQL driver
npm install mysql2

# Install Zod for validation
npm install zod

# Install TypeScript (if not already installed)
npm install --save-dev typescript ts-node
```

### Step 2: Configure Environment Variables

Copy `.env.example` to `.env.local` and update with your database credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Database Configuration
DATABASE_TYPE=mysql
DATABASE_URL=mysql://root:password@localhost:3306/school_platform
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=school_platform
DATABASE_USER=root
DATABASE_PASSWORD=your_password_here
```

### Step 3: Create Database

```bash
# Using MySQL CLI
mysql -u root -p

# In MySQL shell:
CREATE DATABASE school_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 4: Run Migrations

```bash
# Create all tables
npx ts-node lib/db/migrations/001_initial_schema.ts

# Seed data from static schools.ts
npx ts-node lib/db/migrations/002_seed_schools.ts
```

Expected output:
```
🔄 Running migration: 001_initial_schema
Creating database tables...

✓ Created table: themes
✓ Created table: schools
✓ Created table: programs
✓ Created table: events
✓ Created table: gallery
✓ Created table: pages
✓ Created table: contacts
✓ Created table: admins

✓ Migration completed successfully

🔄 Running migration: 002_seed_schools
Seeding database with static school data...

✓ Seeded themes
✓ Seeded 30 schools
✓ Seeded 90 programs
✓ Seeded 90 events
✓ Seeded 30 galleries

✓ Migration completed successfully
Database now contains all 30 schools with their data
```

### Step 5: Verify Database Connection

```bash
# Test connection
npx ts-node -e "
import { healthCheck } from './lib/db/connection';
healthCheck().then(ok => {
  console.log(ok ? '✓ Database connected' : '✗ Connection failed');
  process.exit(ok ? 0 : 1);
});
"
```

---

## Database Schema Details

### Schools Table

```sql
CREATE TABLE schools (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type ENUM('nursery', 'primary', 'secondary') NOT NULL,
  city VARCHAR(100) NOT NULL,
  theme_id VARCHAR(50) NOT NULL,
  tagline VARCHAR(255) NOT NULL,
  about TEXT NOT NULL,
  primary_color VARCHAR(7) NOT NULL,
  secondary_color VARCHAR(7) NOT NULL,
  logo VARCHAR(255) NOT NULL,
  hero_image VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_type (type),
  INDEX idx_city (city),
  INDEX idx_theme_id (theme_id)
);
```

**Fields**:
- `id`: Unique identifier (nursery1, primary5, secondary10, etc.)
- `name`: School name
- `type`: School type (nursery, primary, secondary)
- `city`: Location in Uganda
- `theme_id`: Reference to theme (theme1-theme5)
- `tagline`: School motto
- `about`: School description
- `primary_color`: Hex color for branding
- `secondary_color`: Hex color for accents
- `logo`: Path to logo image
- `hero_image`: Path to hero section image
- `email`: School email
- `phone`: School phone
- `address`: School address

### Programs Table

```sql
CREATE TABLE programs (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  curriculum TEXT,
  `order` INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
  INDEX idx_school_id (school_id),
  INDEX idx_order (`order`)
);
```

**Fields**:
- `id`: Unique identifier
- `school_id`: Foreign key to schools
- `title`: Program name
- `description`: Program description
- `curriculum`: Optional curriculum details
- `order`: Display order (1, 2, 3)

### Events Table

```sql
CREATE TABLE events (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  `date` DATE NOT NULL,
  image VARCHAR(255),
  `order` INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
  INDEX idx_school_id (school_id),
  INDEX idx_date (`date`),
  INDEX idx_order (`order`)
);
```

**Fields**:
- `id`: Unique identifier
- `school_id`: Foreign key to schools
- `title`: Event title
- `description`: Event description
- `date`: Event date (YYYY-MM-DD)
- `image`: Optional event image
- `order`: Display order

### Gallery Table

```sql
CREATE TABLE gallery (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  images JSON NOT NULL,
  captions JSON NOT NULL,
  `order` INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
  INDEX idx_school_id (school_id),
  INDEX idx_order (`order`)
);
```

**Fields**:
- `id`: Unique identifier
- `school_id`: Foreign key to schools
- `title`: Gallery title
- `images`: JSON array of image URLs
- `captions`: JSON array of captions (parallel to images)
- `order`: Display order

### Pages Table

```sql
CREATE TABLE pages (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content LONGTEXT NOT NULL,
  meta_description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
  UNIQUE KEY unique_school_slug (school_id, slug),
  INDEX idx_school_id (school_id),
  INDEX idx_slug (slug)
);
```

**Fields**:
- `id`: Unique identifier
- `school_id`: Foreign key to schools
- `slug`: Page slug (about, admissions, news, etc.)
- `title`: Page title
- `content`: Page content (HTML or markdown)
- `meta_description`: SEO meta description

### Contacts Table

```sql
CREATE TABLE contacts (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
  INDEX idx_school_id (school_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);
```

**Fields**:
- `id`: Unique identifier
- `school_id`: Foreign key to schools
- `name`: Visitor name
- `email`: Visitor email
- `phone`: Visitor phone (optional)
- `message`: Contact message
- `status`: Message status (new, read, replied)

### Admins Table

```sql
CREATE TABLE admins (
  id VARCHAR(50) PRIMARY KEY,
  school_id VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'editor', 'viewer') DEFAULT 'editor',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
  UNIQUE KEY unique_school_email (school_id, email),
  INDEX idx_school_id (school_id),
  INDEX idx_email (email)
);
```

**Fields**:
- `id`: Unique identifier
- `school_id`: Foreign key to schools
- `name`: Admin name
- `email`: Admin email
- `password_hash`: Hashed password
- `role`: Admin role (admin, editor, viewer)
- `is_active`: Active status

### Themes Table

```sql
CREATE TABLE themes (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type ENUM('nursery', 'primary', 'secondary') NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields**:
- `id`: Theme identifier (theme1-theme5)
- `name`: Theme display name
- `type`: School type (nursery, primary, secondary)
- `description`: Theme description

---

## Using Repositories

### Get All Schools

```typescript
import { SchoolRepository } from "@/lib/db/repositories";

const schools = await SchoolRepository.getAll();
```

### Get School by ID

```typescript
const school = await SchoolRepository.getById("nursery1");

if (!school) {
  // Handle not found
}
```

### Get Schools by Type

```typescript
const primarySchools = await SchoolRepository.getByType("primary");
```

### Get Programs for a School

```typescript
import { ProgramRepository } from "@/lib/db/repositories";

const programs = await ProgramRepository.getBySchoolId("nursery1");
```

### Get Events for a School

```typescript
import { EventRepository } from "@/lib/db/repositories";

const events = await EventRepository.getBySchoolId("primary5");
```

### Get Gallery for a School

```typescript
import { GalleryRepository } from "@/lib/db/repositories";

const gallery = await GalleryRepository.getBySchoolId("secondary10");

if (gallery) {
  const images = JSON.parse(gallery.images);
  const captions = JSON.parse(gallery.captions);
}
```

### Create Contact

```typescript
import { ContactRepository } from "@/lib/db/repositories";

const contactId = await ContactRepository.create({
  school_id: "nursery1",
  name: "John Doe",
  email: "john@example.com",
  phone: "+256 700 123 456",
  message: "I'm interested in enrolling my child",
});
```

---

## Validation with Zod

All data is validated using Zod schemas before database operations:

```typescript
import { SchoolSchema, CreateSchoolSchema } from "@/lib/db/validation";

// Validate school data
const result = CreateSchoolSchema.safeParse(data);

if (!result.success) {
  console.error("Validation errors:", result.error.errors);
} else {
  const validatedData = result.data;
  // Use validated data
}
```

---

## Connection Management

### Connection Pool

The connection pool is automatically managed:

```typescript
import { getPool, healthCheck } from "@/lib/db/connection";

// Get connection pool (singleton)
const pool = await getPool();

// Health check
const isHealthy = await healthCheck();
```

### Closing Connections

```typescript
import { closePool } from "@/lib/db/connection";

// Close all connections (typically on app shutdown)
await closePool();
```

---

## Migration Scripts

### Running Migrations

```bash
# Create schema
npx ts-node lib/db/migrations/001_initial_schema.ts

# Seed data
npx ts-node lib/db/migrations/002_seed_schools.ts
```

### Creating New Migrations

Create a new file in `lib/db/migrations/`:

```typescript
// lib/db/migrations/003_add_new_table.ts
import { getPool } from "../connection";

async function runMigration() {
  try {
    const pool = await getPool();
    
    console.log("🔄 Running migration: 003_add_new_table");
    
    // Your migration SQL here
    await pool.execute(`
      CREATE TABLE new_table (
        id VARCHAR(50) PRIMARY KEY,
        ...
      );
    `);
    
    console.log("✓ Migration completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("✗ Migration failed:", error);
    process.exit(1);
  }
}

runMigration();
```

---

## Fallback Logic

The application maintains fallback logic for missing data:

```typescript
// If database query fails, fall back to static data
import { schools } from "@/data/schools";

async function getSchool(id: string) {
  try {
    return await SchoolRepository.getById(id);
  } catch (error) {
    console.warn(`Database error, falling back to static data for ${id}`);
    return schools[id as keyof typeof schools] || null;
  }
}
```

---

## Performance Considerations

### Indexes

All tables have indexes on frequently queried columns:
- `schools`: type, city, theme_id
- `programs`: school_id, order
- `events`: school_id, date, order
- `gallery`: school_id, order
- `pages`: school_id, slug
- `contacts`: school_id, status, created_at
- `admins`: school_id, email

### Connection Pooling

- Pool size: 10 connections
- Queue limit: 0 (unlimited)
- Keep-alive enabled for long-running connections

### Query Optimization

- Use `LIMIT` for pagination
- Use indexes for WHERE clauses
- Use `ORDER BY` with indexed columns

---

## Troubleshooting

### Connection Failed

```
Error: DATABASE_URL environment variable is not set
```

**Solution**: Check `.env.local` has `DATABASE_URL` set correctly.

### Table Already Exists

```
⚠️  Table already exists: schools
```

**Solution**: This is normal on subsequent runs. Tables are created with `CREATE TABLE IF NOT EXISTS`.

### Foreign Key Constraint Error

```
Error: Cannot add or update a child row: a foreign key constraint fails
```

**Solution**: Ensure parent records exist before inserting child records. Run migrations in order.

### Connection Pool Exhausted

```
Error: No connections available in the connection pool
```

**Solution**: Increase `connectionLimit` in `lib/db/connection.ts` or optimize queries to release connections faster.

---

## Next Steps

1. **Refactor Components**: Update theme components to fetch data from database instead of static data
2. **Create API Routes**: Build API endpoints for CRUD operations
3. **Admin Dashboard**: Create admin interface for managing school data
4. **Caching**: Implement Redis caching for frequently accessed data
5. **Search**: Add full-text search across schools and content

---

## Files Created

- `lib/db/schema.ts` - Database schema definitions
- `lib/db/validation.ts` - Zod validation schemas
- `lib/db/connection.ts` - Database connection management
- `lib/db/repositories.ts` - Data access layer
- `lib/db/migrations/001_initial_schema.ts` - Schema creation
- `lib/db/migrations/002_seed_schools.ts` - Data seeding
- `.env.example` - Updated with database configuration

---

## Summary

The database integration is now complete with:
- ✓ 8 database tables with proper relationships
- ✓ Zod validation for all entities
- ✓ Connection pooling for performance
- ✓ Type-safe repositories for data access
- ✓ Migration scripts for schema and data
- ✓ Environment configuration
- ✓ Fallback logic for missing data

Ready for Phase 2 component refactoring to use dynamic database queries.
