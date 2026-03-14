# Phase 2: Components Refactor Guide - Database Integration

**Date**: March 11, 2026  
**Status**: Refactoring Strategy & Implementation  
**Scope**: Update all 145 theme components to use dynamic database queries

---

## Overview

This guide explains how to refactor all theme components to fetch data from the database instead of relying on static `schools.ts` data. The refactoring maintains backward compatibility with fallback logic.

---

## Architecture Changes

### Before (Phase 1)
```
Static Data (schools.ts)
    ↓
Components receive school object
    ↓
Components render using school.field
```

### After (Phase 2)
```
Database (MySQL)
    ↓
Repositories (SchoolRepository, ProgramRepository, etc.)
    ↓
Fetch Utility (getSchoolData, getProgramsData, etc.)
    ↓
Components fetch data + render
    ↓
Fallback to static data if database fails
```

---

## Key Changes

### 1. Layout Components

**File**: `app/[School]/layout.tsx`

**Changes**:
- Import `SchoolRepository` from `@/lib/db/repositories`
- In `generateMetadata()`: Fetch school from database with fallback
- In `generateStaticParams()`: Fetch all schools from database with fallback
- In default export: Fetch school from database with fallback

**Pattern**:
```typescript
try {
  school = await SchoolRepository.getById(schoolId);
} catch (error) {
  console.warn(`Database error, using static data:`, error);
  school = schools[schoolId as SchoolKey] || null;
}
```

### 2. Page Components

**File**: `app/[School]/page.tsx`

**Changes**:
- Import `SchoolRepository` from `@/lib/db/repositories`
- Fetch school from database with fallback
- Handle both `theme_id` (database) and `theme` (static) field names

**Pattern**:
```typescript
let school = null;
try {
  school = await SchoolRepository.getById(schoolId);
} catch (error) {
  console.warn(`Database error, using static data:`, error);
  school = schools[schoolId as SchoolKey] || null;
}

const themeId = "theme_id" in school ? school.theme_id : school.theme;
```

### 3. Theme Index Components

**Files**: `themes/[type]/[theme]/index.tsx` (15 files)

**Changes**:
- Import fetch utilities from `@/lib/db/fetch-school-data`
- Fetch school data with fallback
- Pass normalized data to Layout component

**Pattern**:
```typescript
import { getSchoolData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

export default async function ThemeComponent({ school }: { school: any }) {
  // Normalize school data (handle both DB and static formats)
  const normalizedSchool = normalizeSchoolData(school);
  
  return (
    <Layout school={normalizedSchool}>
      {/* Child components */}
    </Layout>
  );
}
```

### 4. Section Components

**Files**: 
- `HeroSection.tsx` (15 files)
- `AboutSection.tsx` (15 files)
- `ProgramsSection.tsx` (10 files - nursery/primary)
- `DepartmentsSection.tsx` (5 files - secondary)
- `EventsSection.tsx` (10 files - nursery/primary)
- `NewsSection.tsx` (5 files - secondary)
- `GallerySection.tsx` (15 files)
- `ContactSection.tsx` (15 files)

**Changes**:
- Import fetch utilities from `@/lib/db/fetch-school-data`
- Fetch related data (programs, events, gallery) from database with fallback
- Normalize data to handle both formats
- Pass normalized data to rendering logic

**Pattern for ProgramsSection**:
```typescript
import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

export default async function ProgramsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs
  const programs = programsData.map(normalizeProgramData);
  
  return (
    <section>
      {programs.map((program, index) => (
        <div key={index}>
          <h3>{program.title}</h3>
          <p>{program.description}</p>
        </div>
      ))}
    </section>
  );
}
```

**Pattern for EventsSection**:
```typescript
import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

export default async function EventsSection({ school }: { school: any }) {
  // Fetch events from database with fallback
  const eventsData = await getEventsData(school.id);
  
  // Normalize events
  const events = eventsData.map(normalizeEventData);
  
  return (
    <section>
      {events.map((event, index) => (
        <div key={index}>
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <p>{event.description}</p>
        </div>
      ))}
    </section>
  );
}
```

**Pattern for GallerySection**:
```typescript
import { getGalleryData, normalizeGalleryData } from "@/lib/db/fetch-school-data";

export default async function GallerySection({ school }: { school: any }) {
  // Fetch gallery from database with fallback
  const galleryData = await getGalleryData(school.id);
  
  // Normalize gallery
  const gallery = normalizeGalleryData(galleryData);
  
  return (
    <section>
      {gallery.map((item, index) => (
        <div key={index}>
          <img src={item.url} alt={item.caption} />
          <p>{item.caption}</p>
        </div>
      ))}
    </section>
  );
}
```

### 5. Navbar & Footer Components

**Files**: 
- `Navbar.tsx` (15 files)
- `Footer.tsx` (15 files)

**Changes**:
- No data fetching needed (use school object passed from parent)
- Normalize school data to handle both formats
- Ensure all color and contact fields are accessible

**Pattern**:
```typescript
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

export default function Navbar({ school }: { school: any }) {
  // Normalize school data
  const normalizedSchool = normalizeSchoolData(school);
  
  return (
    <nav style={{ backgroundColor: normalizedSchool.primaryColor }}>
      {/* Navigation content */}
    </nav>
  );
}
```

---

## Data Normalization

### School Data

**Database Format**:
```typescript
{
  id: "nursery1",
  name: "Little Stars Nursery",
  type: "nursery",
  theme_id: "theme1",
  primary_color: "#1e40af",
  secondary_color: "#3b82f6",
  hero_image: "/heroes/nursery1.jpg",
  // ... other fields
}
```

**Static Format**:
```typescript
{
  id: "nursery1",
  name: "Little Stars Nursery",
  type: "nursery",
  theme: "theme1",
  primaryColor: "#1e40af",
  secondaryColor: "#3b82f6",
  heroImage: "/heroes/nursery1.jpg",
  // ... other fields
}
```

**Normalization**:
```typescript
const normalizedSchool = normalizeSchoolData(school);
// Result has both formats:
// - normalizedSchool.theme_id (database)
// - normalizedSchool.theme (static)
// - normalizedSchool.primary_color (database)
// - normalizedSchool.primaryColor (static)
```

### Programs Data

**Database Format**:
```typescript
{
  id: "prog_123",
  school_id: "nursery1",
  title: "Baby Class",
  description: "Ages 2-3 years...",
  order: 1,
}
```

**Static Format**:
```typescript
{
  title: "Baby Class",
  description: "Ages 2-3 years...",
}
```

**Normalization**:
```typescript
const normalizedProgram = normalizeProgramData(program);
// Result: { title, description }
```

### Events Data

**Database Format**:
```typescript
{
  id: "evt_123",
  school_id: "nursery1",
  title: "Parents Day",
  date: "2026-03-15",
  description: "Meet the teachers...",
  order: 1,
}
```

**Static Format**:
```typescript
{
  title: "Parents Day",
  date: "March 15, 2026",
  description: "Meet the teachers...",
}
```

**Normalization**:
```typescript
const normalizedEvent = normalizeEventData(event);
// Result: { title, date, description }
```

### Gallery Data

**Database Format**:
```typescript
{
  id: "gal_123",
  school_id: "nursery1",
  title: "School Gallery",
  images: ["/gallery/nursery1-1.jpg", "/gallery/nursery1-2.jpg"],
  captions: ["Play Area", "Learning Time"],
  order: 0,
}
```

**Static Format**:
```typescript
[
  { url: "/gallery/nursery1-1.jpg", caption: "Play Area" },
  { url: "/gallery/nursery1-2.jpg", caption: "Learning Time" },
]
```

**Normalization**:
```typescript
const normalizedGallery = normalizeGalleryData(gallery);
// Result: [{ url, caption }, { url, caption }, ...]
```

---

## Fallback Logic

### Database Error Handling

```typescript
try {
  const data = await Repository.getBySchoolId(schoolId);
  if (data && data.length > 0) {
    return data;
  }
} catch (error) {
  console.warn(`Database error for ${schoolId}:`, error);
}

// Fall back to static data
return staticSchool?.programs || [];
```

### Missing Data Handling

```typescript
// If database returns empty array, use static data
const programs = await getProgramsData(schoolId);
// programs will be either:
// - Database programs (if available)
// - Static programs (if database fails or returns empty)
// - Empty array (if neither source has data)
```

---

## Implementation Steps

### Phase 2A: Core Infrastructure (DONE)
- ✓ Database schema created
- ✓ Connection pool configured
- ✓ Repositories implemented
- ✓ Validation schemas created
- ✓ Fetch utility created

### Phase 2B: Layout & Page Refactoring (IN PROGRESS)
- ✓ `app/[School]/layout.tsx` - Updated
- ✓ `app/[School]/page.tsx` - Updated
- [ ] All 15 theme index files
- [ ] All 15 Layout components
- [ ] All 15 Navbar components
- [ ] All 15 Footer components

### Phase 2C: Section Components Refactoring
- [ ] All 15 HeroSection components
- [ ] All 15 AboutSection components
- [ ] All 10 ProgramsSection components (nursery/primary)
- [ ] All 5 DepartmentsSection components (secondary)
- [ ] All 10 EventsSection components (nursery/primary)
- [ ] All 5 NewsSection components (secondary)
- [ ] All 15 GallerySection components
- [ ] All 15 ContactSection components

### Phase 2D: Testing & Verification
- [ ] Verify all 30 schools render correctly
- [ ] Test fallback logic (disable database, verify static data works)
- [ ] Performance testing (database vs static)
- [ ] Create verification report

---

## Testing Checklist

### Database Available
- [ ] All 30 schools load correctly
- [ ] Programs/Events/Gallery display correctly
- [ ] Colors and images render properly
- [ ] Navigation works on all pages

### Database Unavailable (Fallback)
- [ ] All 30 schools still load from static data
- [ ] Programs/Events/Gallery display from static data
- [ ] No errors in console
- [ ] Application remains functional

### Mixed Data
- [ ] Some schools from database, some from static
- [ ] Data normalization works correctly
- [ ] No field name conflicts

---

## Performance Considerations

### Database Queries
- Queries are cached at the component level
- Use `revalidatePath()` for ISR (Incremental Static Regeneration)
- Consider Redis caching for frequently accessed data

### Static Generation
- `generateStaticParams()` pre-renders all 30 schools at build time
- Reduces runtime database queries
- Falls back to dynamic rendering if database unavailable

### Optimization
```typescript
// Use ISR for school pages (revalidate every 3600 seconds)
export const revalidate = 3600;

// Or use dynamic rendering for real-time data
export const dynamic = 'force-dynamic';
```

---

## File Structure After Refactoring

```
school-platform/
├── app/
│   └── [School]/
│       ├── layout.tsx (UPDATED - database queries)
│       ├── page.tsx (UPDATED - database queries)
│       ├── about/
│       ├── programs/
│       ├── events/
│       ├── gallery/
│       ├── contact/
│       ├── departments/ (secondary)
│       ├── admissions/ (secondary)
│       └── news/ (secondary)
├── lib/
│   └── db/
│       ├── schema.ts (DONE)
│       ├── connection.ts (DONE)
│       ├── validation.ts (DONE)
│       ├── repositories.ts (DONE)
│       ├── fetch-school-data.ts (NEW - fetch utility)
│       └── migrations/
├── themes/
│   ├── nursery/
│   │   ├── theme1/
│   │   │   ├── index.tsx (TO UPDATE)
│   │   │   └── components/
│   │   │       ├── Layout.tsx (TO UPDATE)
│   │   │       ├── Navbar.tsx (TO UPDATE)
│   │   │       ├── Footer.tsx (TO UPDATE)
│   │   │       ├── HeroSection.tsx (TO UPDATE)
│   │   │       ├── AboutSection.tsx (TO UPDATE)
│   │   │       ├── ProgramsSection.tsx (TO UPDATE)
│   │   │       ├── EventsSection.tsx (TO UPDATE)
│   │   │       ├── GallerySection.tsx (TO UPDATE)
│   │   │       └── ContactSection.tsx (TO UPDATE)
│   │   ├── theme2-5/ (similar structure)
│   ├── primary/ (similar structure)
│   └── secondary/ (similar structure with DepartmentsSection, NewsSection, AdmissionsSection)
└── data/
    └── schools.ts (KEPT for fallback)
```

---

## Summary

The refactoring maintains backward compatibility while enabling dynamic database queries:

1. **Database First**: Try to fetch from database
2. **Fallback**: Use static data if database fails
3. **Normalization**: Handle both data formats seamlessly
4. **Type Safety**: Use Zod validation for all data
5. **Performance**: Use ISR and caching for optimization

All 30 schools will continue to render correctly with or without database access.

