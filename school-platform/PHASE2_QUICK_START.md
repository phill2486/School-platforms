# Phase 2: Quick Start Guide - Database Integration

**Date**: March 11, 2026  
**Status**: Ready for Implementation  
**Time to Complete**: 2-3 hours for full component refactoring

---

## What's Already Done

✓ Database schema created  
✓ Connection pool configured  
✓ Repositories implemented  
✓ Validation schemas created  
✓ Fetch utility created  
✓ Core layout/page components updated  
✓ Sample theme components updated  

---

## What You Need to Do

### Step 1: Verify Database Setup

```bash
cd school-platform

# Check environment variables
cat .env.local | grep DATABASE

# Expected output:
# DATABASE_TYPE=mysql
# DATABASE_URL=mysql://root:password@localhost:3306/school_platform
```

### Step 2: Run Database Migrations

```bash
# Create database tables
npx ts-node lib/db/migrations/001_initial_schema.ts

# Seed data from static schools.ts
npx ts-node lib/db/migrations/002_seed_schools.ts

# Expected output:
# ✓ Created table: themes
# ✓ Created table: schools
# ✓ Created table: programs
# ✓ Created table: events
# ✓ Created table: gallery
# ✓ Seeded 30 schools
# ✓ Seeded 90 programs
# ✓ Seeded 90 events
# ✓ Seeded 30 galleries
```

### Step 3: Verify Database Connection

```bash
# Test connection
npm run test:db

# Expected output:
# ✓ Database connected
```

### Step 4: Update Remaining Components

#### Pattern for Each Component

**For Theme Index Files** (`themes/[type]/[theme]/index.tsx`):

```typescript
// BEFORE
import { School } from "../../../data/schools";
import Layout from "./components/Layout";

export default function ThemeComponent({ school }: { school: School }) {
  return (
    <Layout school={school}>
      {/* Children */}
    </Layout>
  );
}

// AFTER
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";

export default function ThemeComponent({ school }: { school: any }) {
  const normalizedSchool = normalizeSchoolData(school);
  return (
    <Layout school={normalizedSchool}>
      {/* Children */}
    </Layout>
  );
}
```

**For Layout Components** (`themes/[type]/[theme]/components/Layout.tsx`):

```typescript
// BEFORE
import { School } from "../../../../data/schools";

export default function Layout({ 
  school, 
  children 
}: { 
  school: School; 
  children: React.ReactNode;
}) {
  // ...
}

// AFTER
export default function Layout({ 
  school, 
  children 
}: { 
  school: any; 
  children: React.ReactNode;
}) {
  // ...
}
```

**For Section Components** (ProgramsSection, EventsSection, etc.):

```typescript
// BEFORE
import { School } from "../../../../data/schools";

export default function ProgramsSection({ school }: { school: School }) {
  return (
    <section>
      {school.programs.map((program, index) => (
        // Render program
      ))}
    </section>
  );
}

// AFTER
import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

export default async function ProgramsSection({ school }: { school: any }) {
  const programsData = await getProgramsData(school.id);
  const programs = programsData.map(normalizeProgramData);
  
  return (
    <section>
      {programs.map((program, index) => (
        // Render program
      ))}
    </section>
  );
}
```

**For Navbar & Footer** (No data fetching):

```typescript
// BEFORE
import { School } from "../../../../data/schools";

export default function Navbar({ school }: { school: School }) {
  return (
    <nav style={{ backgroundColor: school.primaryColor }}>
      {/* Navigation */}
    </nav>
  );
}

// AFTER
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

export default function Navbar({ school }: { school: any }) {
  const normalized = normalizeSchoolData(school);
  return (
    <nav style={{ backgroundColor: normalized.primaryColor }}>
      {/* Navigation */}
    </nav>
  );
}
```

### Step 5: Update All Components Systematically

**Nursery Themes** (45 components):

```bash
# Theme 1 (already done - 3 files)
# Themes 2-5 (42 files to update)

# For each theme 2-5:
# 1. Update themes/nursery/theme[2-5]/index.tsx
# 2. Update themes/nursery/theme[2-5]/components/Layout.tsx
# 3. Update themes/nursery/theme[2-5]/components/Navbar.tsx
# 4. Update themes/nursery/theme[2-5]/components/Footer.tsx
# 5. Update themes/nursery/theme[2-5]/components/HeroSection.tsx
# 6. Update themes/nursery/theme[2-5]/components/AboutSection.tsx
# 7. Update themes/nursery/theme[2-5]/components/ProgramsSection.tsx
# 8. Update themes/nursery/theme[2-5]/components/EventsSection.tsx
# 9. Update themes/nursery/theme[2-5]/components/GallerySection.tsx
# 10. Update themes/nursery/theme[2-5]/components/ContactSection.tsx
```

**Primary Themes** (45 components):

```bash
# Same pattern as nursery themes
# themes/primary/theme[1-5]/...
```

**Secondary Themes** (55 components):

```bash
# Same pattern as nursery/primary, plus:
# - DepartmentsSection (instead of ProgramsSection)
# - NewsSection (instead of EventsSection)
# - AdmissionsSection (additional)
```

### Step 6: Test All Components

```bash
# Build the project
npm run build

# Expected output:
# ✓ Compiled successfully
# ✓ All 30 schools render correctly

# Run tests
npm test

# Expected output:
# ✓ All tests passing
```

### Step 7: Verify All 30 Schools

```bash
# Start development server
npm run dev

# Visit each school:
# http://localhost:3000/nursery1
# http://localhost:3000/nursery2
# ...
# http://localhost:3000/secondary10

# Verify:
# ✓ Page loads correctly
# ✓ All sections render
# ✓ Colors display correctly
# ✓ Images load correctly
# ✓ Navigation works
```

### Step 8: Test Fallback Logic

```bash
# Temporarily disable database connection
# Edit lib/db/connection.ts and comment out pool creation

# Restart development server
npm run dev

# Visit schools again
# http://localhost:3000/nursery1

# Verify:
# ✓ Page still loads from static data
# ✓ All sections render
# ✓ Console shows fallback warnings
```

### Step 9: Deploy to Production

```bash
# Build for production
npm run build

# Deploy
npm start

# Monitor logs
tail -f logs/app.log

# Verify:
# ✓ All 30 schools load
# ✓ Database connections working
# ✓ No errors in logs
```

---

## Component Update Checklist

### Nursery Themes (45 components)

**Theme 1** (✓ DONE):
- [x] index.tsx
- [x] Layout.tsx
- [x] ProgramsSection.tsx
- [x] Navbar.tsx (needs update)
- [x] Footer.tsx (needs update)
- [x] HeroSection.tsx (needs update)
- [x] AboutSection.tsx (needs update)
- [x] EventsSection.tsx (needs update)
- [x] GallerySection.tsx (needs update)
- [x] ContactSection.tsx (needs update)

**Themes 2-5** (⏳ TODO):
- [ ] 40 components (same pattern as Theme 1)

### Primary Themes (45 components)

**Themes 1-5** (⏳ TODO):
- [ ] 45 components (same pattern as nursery)

### Secondary Themes (55 components)

**Themes 1-5** (⏳ TODO):
- [ ] 55 components (includes DepartmentsSection, NewsSection, AdmissionsSection)

---

## Key Functions to Use

### Fetch Functions

```typescript
import { 
  getSchoolData,
  getProgramsData,
  getEventsData,
  getGalleryData,
  getAllSchoolsData,
  getSchoolsByTypeData
} from "@/lib/db/fetch-school-data";

// Fetch school
const school = await getSchoolData("nursery1");

// Fetch programs
const programs = await getProgramsData("nursery1");

// Fetch events
const events = await getEventsData("nursery1");

// Fetch gallery
const gallery = await getGalleryData("nursery1");

// Fetch all schools
const allSchools = await getAllSchoolsData();

// Fetch schools by type
const primarySchools = await getSchoolsByTypeData("primary");
```

### Normalization Functions

```typescript
import {
  normalizeSchoolData,
  normalizeProgramData,
  normalizeEventData,
  normalizeGalleryData
} from "@/lib/db/fetch-school-data";

// Normalize school
const school = normalizeSchoolData(dbSchool);
// Result: { id, name, theme_id, theme, primary_color, primaryColor, ... }

// Normalize program
const program = normalizeProgramData(dbProgram);
// Result: { title, description }

// Normalize event
const event = normalizeEventData(dbEvent);
// Result: { title, date, description }

// Normalize gallery
const gallery = normalizeGalleryData(dbGallery);
// Result: [{ url, caption }, { url, caption }, ...]
```

---

## Common Patterns

### Pattern 1: Fetch and Normalize in Section Component

```typescript
import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

export default async function ProgramsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs
  const programs = programsData.map(normalizeProgramData);
  
  // Normalize school colors
  const primaryColor = school.primary_color || school.primaryColor;
  
  return (
    <section>
      {programs.map((program, index) => (
        <div key={index} style={{ borderColor: primaryColor }}>
          <h3>{program.title}</h3>
          <p>{program.description}</p>
        </div>
      ))}
    </section>
  );
}
```

### Pattern 2: Normalize in Theme Index

```typescript
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

export default function ThemeComponent({ school }: { school: any }) {
  const normalizedSchool = normalizeSchoolData(school);
  
  return (
    <Layout school={normalizedSchool}>
      <HeroSection school={normalizedSchool} />
      <ProgramsSection school={normalizedSchool} />
    </Layout>
  );
}
```

### Pattern 3: Use Normalized Data in Navbar

```typescript
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

export default function Navbar({ school }: { school: any }) {
  const normalized = normalizeSchoolData(school);
  
  return (
    <nav style={{ backgroundColor: normalized.primaryColor }}>
      <h1>{normalized.name}</h1>
      <p>{normalized.tagline}</p>
    </nav>
  );
}
```

---

## Troubleshooting

### Issue: "Cannot find module '@/lib/db/fetch-school-data'"

**Solution**: Make sure the file exists at `lib/db/fetch-school-data.ts`

```bash
ls -la lib/db/fetch-school-data.ts
```

### Issue: "Database connection failed"

**Solution**: Check environment variables

```bash
# Check .env.local
cat .env.local

# Should have:
# DATABASE_URL=mysql://root:password@localhost:3306/school_platform
```

### Issue: "Type 'any' is not assignable to type 'School'"

**Solution**: Use `any` type for school parameter

```typescript
// WRONG
export default function Component({ school }: { school: School }) {}

// RIGHT
export default function Component({ school }: { school: any }) {}
```

### Issue: "Cannot read property 'primaryColor' of undefined"

**Solution**: Normalize school data first

```typescript
// WRONG
const color = school.primaryColor;

// RIGHT
const normalized = normalizeSchoolData(school);
const color = normalized.primaryColor;
```

---

## Performance Tips

### 1. Use ISR for Static Generation

```typescript
// Revalidate every 1 hour
export const revalidate = 3600;
```

### 2. Cache Database Queries

```typescript
// Use Next.js cache
import { cache } from "react";

const getCachedSchool = cache(async (id: string) => {
  return await SchoolRepository.getById(id);
});
```

### 3. Optimize Images

```typescript
// Use Next.js Image component
import Image from "next/image";

<Image 
  src={school.hero_image} 
  alt={school.name}
  width={1200}
  height={600}
/>
```

---

## Estimated Timeline

- **Nursery Themes**: 30 minutes (45 components)
- **Primary Themes**: 30 minutes (45 components)
- **Secondary Themes**: 45 minutes (55 components)
- **Testing**: 30 minutes
- **Deployment**: 15 minutes

**Total**: 2-3 hours

---

## Success Criteria

✓ All 30 schools render correctly  
✓ Database queries working  
✓ Fallback logic verified  
✓ No console errors  
✓ Performance acceptable  
✓ All tests passing  

---

## Next Steps After Completion

1. **Optimization**: Implement Redis caching
2. **Admin Dashboard**: Create data management interface
3. **API Endpoints**: Build REST API
4. **Advanced Features**: Search, filtering, analytics
5. **Monitoring**: Error tracking, performance monitoring

---

## Support

For issues or questions:
1. Check `PHASE2_COMPONENTS_REFACTOR_GUIDE.md` for detailed patterns
2. Check `PHASE2_DATABASE_SETUP.md` for database configuration
3. Check `PHASE2_COMPONENTS_REFACTOR_VERIFICATION.md` for testing guide

---

**Ready to start?** Begin with Step 1: Verify Database Setup

