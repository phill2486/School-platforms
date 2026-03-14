# Phase 2: Database Integration - Quick Reference

**Quick setup and usage guide for database integration**

---

## Installation

```bash
npm install mysql2 zod
```

---

## Environment Setup

```env
DATABASE_TYPE=mysql
DATABASE_URL=mysql://root:password@localhost:3306/school_platform
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=school_platform
DATABASE_USER=root
DATABASE_PASSWORD=your_password_here
```

---

## Database Setup

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE school_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run migrations
npx ts-node lib/db/migrations/001_initial_schema.ts
npx ts-node lib/db/migrations/002_seed_schools.ts

# Verify connection
npx ts-node -e "import { healthCheck } from './lib/db/connection'; healthCheck().then(ok => console.log(ok ? '✓ Connected' : '✗ Failed'));"
```

---

## Common Queries

### Get All Schools

```typescript
import { SchoolRepository } from "@/lib/db/repositories";

const schools = await SchoolRepository.getAll();
```

### Get School by ID

```typescript
const school = await SchoolRepository.getById("nursery1");
```

### Get Schools by Type

```typescript
const primary = await SchoolRepository.getByType("primary");
```

### Get Programs for School

```typescript
import { ProgramRepository } from "@/lib/db/repositories";

const programs = await ProgramRepository.getBySchoolId("nursery1");
```

### Get Events for School

```typescript
import { EventRepository } from "@/lib/db/repositories";

const events = await EventRepository.getBySchoolId("nursery1");
```

### Get Gallery for School

```typescript
import { GalleryRepository } from "@/lib/db/repositories";

const gallery = await GalleryRepository.getBySchoolId("nursery1");
if (gallery) {
  const images = JSON.parse(gallery.images);
  const captions = JSON.parse(gallery.captions);
}
```

### Create Contact

```typescript
import { ContactRepository } from "@/lib/db/repositories";

const id = await ContactRepository.create({
  school_id: "nursery1",
  name: "John Doe",
  email: "john@example.com",
  message: "Inquiry about enrollment",
});
```

---

## Validation

```typescript
import { CreateSchoolSchema } from "@/lib/db/validation";

const result = CreateSchoolSchema.safeParse(data);
if (result.success) {
  // Use result.data
} else {
  // Handle result.error.errors
}
```

---

## File Structure

```
lib/db/
├── schema.ts              # Database schema definitions
├── validation.ts          # Zod validation schemas
├── connection.ts          # Connection management
├── repositories.ts        # Data access layer
└── migrations/
    ├── 001_initial_schema.ts
    └── 002_seed_schools.ts
```

---

## Database Tables

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| schools | Core school data | id, name, type, city, theme_id |
| programs | Programs/Departments | school_id, title, description |
| events | Events/News | school_id, title, date |
| gallery | Gallery images | school_id, images[], captions[] |
| pages | Dynamic content | school_id, slug, content |
| contacts | Contact submissions | school_id, name, email, message |
| admins | Admin users | school_id, email, role |
| themes | Theme reference | id, name, type |

---

## Repositories Available

- `SchoolRepository` - Schools CRUD
- `ProgramRepository` - Programs CRUD
- `EventRepository` - Events CRUD
- `GalleryRepository` - Gallery CRUD
- `PageRepository` - Pages CRUD
- `ContactRepository` - Contacts CRUD
- `AdminRepository` - Admins CRUD

---

## Error Handling

```typescript
try {
  const school = await SchoolRepository.getById("nursery1");
  if (!school) {
    // Handle not found
  }
} catch (error) {
  console.error("Database error:", error);
  // Fall back to static data
}
```

---

## Next: Component Refactoring

Update components to use database:

```typescript
// Before (static)
import { schools } from "@/data/schools";
const school = schools[schoolId];

// After (dynamic)
import { SchoolRepository } from "@/lib/db/repositories";
const school = await SchoolRepository.getById(schoolId);
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Connection failed | Check DATABASE_URL in .env.local |
| Table exists error | Normal on re-run, tables use IF NOT EXISTS |
| Foreign key error | Ensure parent records exist |
| No connections | Increase connectionLimit in connection.ts |

---

## Performance Tips

- Use indexes on frequently queried columns ✓
- Connection pooling enabled ✓
- Queries optimized with ORDER BY and LIMIT ✓
- JSON fields for flexible data (gallery, pages) ✓

---

## Status

✓ Schema created  
✓ Validation schemas (Zod)  
✓ Connection pooling  
✓ Repositories implemented  
✓ Migration scripts ready  
✓ Environment configured  

**Next**: Refactor components to use database queries
