# Phase 2: Batch Refactoring Strategy - All 142 Components

**Date**: March 11, 2026  
**Status**: Batch Refactoring In Progress  
**Scope**: Nursery themes 2-5, Primary themes 1-5, Secondary themes 1-5

---

## Overview

This document outlines the systematic batch refactoring of all 142 remaining theme components to use database queries with fallback logic.

**Components to Update**:
- Nursery themes 2-5: 42 components (9 per theme)
- Primary themes 1-5: 45 components (9 per theme)
- Secondary themes 1-5: 55 components (11 per theme)

**Total**: 142 components

---

## Refactoring Pattern

### For Each Theme (9-11 components):

1. **Theme Index** (`index.tsx`)
   - Import normalization function
   - Normalize school data
   - Pass to Layout

2. **Layout** (`components/Layout.tsx`)
   - Change school type from `School` to `any`
   - Pass normalized data to children

3. **Navbar** (`components/Navbar.tsx`)
   - Import normalization function
   - Normalize school data
   - Use both field formats

4. **Footer** (`components/Footer.tsx`)
   - Import normalization function
   - Normalize school data
   - Use both field formats

5. **HeroSection** (`components/HeroSection.tsx`)
   - No changes needed (uses school object passed from parent)
   - Just update type to `any`

6. **AboutSection** (`components/AboutSection.tsx`)
   - No changes needed (uses school object passed from parent)
   - Just update type to `any`

7. **ProgramsSection** (`components/ProgramsSection.tsx`) - Nursery/Primary
   - Import fetch and normalization functions
   - Fetch programs from database
   - Normalize programs
   - Render programs

8. **EventsSection** (`components/EventsSection.tsx`) - Nursery/Primary
   - Import fetch and normalization functions
   - Fetch events from database
   - Normalize events
   - Render events

9. **GallerySection** (`components/GallerySection.tsx`)
   - Import fetch and normalization functions
   - Fetch gallery from database
   - Normalize gallery
   - Render gallery

10. **ContactSection** (`components/ContactSection.tsx`)
    - No changes needed (uses school object passed from parent)
    - Just update type to `any`

11. **DepartmentsSection** (`components/DepartmentsSection.tsx`) - Secondary only
    - Import fetch and normalization functions
    - Fetch programs (departments) from database
    - Normalize programs
    - Render departments

12. **NewsSection** (`components/NewsSection.tsx`) - Secondary only
    - Import fetch and normalization functions
    - Fetch events (news) from database
    - Normalize events
    - Render news

13. **AdmissionsSection** (`components/AdmissionsSection.tsx`) - Secondary only
    - No changes needed (uses school object passed from parent)
    - Just update type to `any`

---

## Component Update Checklist

### Nursery Themes

**Theme 1** (✓ DONE):
- [x] index.tsx
- [x] Layout.tsx
- [x] Navbar.tsx
- [x] Footer.tsx
- [x] HeroSection.tsx
- [x] AboutSection.tsx
- [x] ProgramsSection.tsx
- [x] EventsSection.tsx
- [x] GallerySection.tsx
- [x] ContactSection.tsx

**Theme 2** (⏳ TODO):
- [ ] index.tsx
- [ ] Layout.tsx
- [ ] Navbar.tsx
- [ ] Footer.tsx
- [ ] HeroSection.tsx
- [ ] AboutSection.tsx
- [ ] ProgramsSection.tsx
- [ ] EventsSection.tsx
- [ ] GallerySection.tsx
- [ ] ContactSection.tsx

**Themes 3-5** (⏳ TODO):
- [ ] 30 components (same pattern as Theme 2)

### Primary Themes

**Themes 1-5** (⏳ TODO):
- [ ] 45 components (same pattern as nursery)

### Secondary Themes

**Themes 1-5** (⏳ TODO):
- [ ] 55 components (includes DepartmentsSection, NewsSection, AdmissionsSection)

---

## Key Changes by Component Type

### Theme Index Files

**Before**:
```typescript
import { School } from "../../../data/schools";
import Layout from "./components/Layout";

export default function Theme({ school }: { school: School }) {
  return <Layout school={school}>{/* ... */}</Layout>;
}
```

**After**:
```typescript
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";

export default function Theme({ school }: { school: any }) {
  const normalizedSchool = normalizeSchoolData(school);
  return <Layout school={normalizedSchool}>{/* ... */}</Layout>;
}
```

### Layout Files

**Before**:
```typescript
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
```

**After**:
```typescript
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

### Navbar/Footer Files

**Before**:
```typescript
import { School } from "../../../../data/schools";

export default function Navbar({ school }: { school: School }) {
  return <nav style={{ backgroundColor: school.primaryColor }}>{/* ... */}</nav>;
}
```

**After**:
```typescript
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

export default function Navbar({ school }: { school: any }) {
  const normalized = normalizeSchoolData(school);
  return <nav style={{ backgroundColor: normalized.primaryColor }}>{/* ... */}</nav>;
}
```

### Section Files (ProgramsSection, EventsSection, etc.)

**Before**:
```typescript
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
```

**After**:
```typescript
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

---

## Implementation Steps

### Step 1: Update Nursery Themes 2-5 (36 components)

For each theme (2, 3, 4, 5):
1. Update `themes/nursery/theme[N]/index.tsx`
2. Update `themes/nursery/theme[N]/components/Layout.tsx`
3. Update `themes/nursery/theme[N]/components/Navbar.tsx`
4. Update `themes/nursery/theme[N]/components/Footer.tsx`
5. Update `themes/nursery/theme[N]/components/HeroSection.tsx`
6. Update `themes/nursery/theme[N]/components/AboutSection.tsx`
7. Update `themes/nursery/theme[N]/components/ProgramsSection.tsx`
8. Update `themes/nursery/theme[N]/components/EventsSection.tsx`
9. Update `themes/nursery/theme[N]/components/GallerySection.tsx`
10. Update `themes/nursery/theme[N]/components/ContactSection.tsx`

### Step 2: Update Primary Themes 1-5 (45 components)

Same pattern as nursery themes

### Step 3: Update Secondary Themes 1-5 (55 components)

Same pattern as nursery/primary, plus:
- Update `DepartmentsSection.tsx`
- Update `NewsSection.tsx`
- Update `AdmissionsSection.tsx`

---

## Verification Checklist

### For Each Theme:

- [ ] All 9-11 components updated
- [ ] No TypeScript errors
- [ ] All imports correct
- [ ] Normalization functions used
- [ ] Database queries with fallback
- [ ] Comments added
- [ ] Tailwind CSS styles preserved
- [ ] Routing logic unchanged

### For All 30 Schools:

- [ ] nursery1-nursery10 render correctly
- [ ] primary1-primary10 render correctly
- [ ] secondary1-secondary10 render correctly
- [ ] All sections display correctly
- [ ] Colors render correctly
- [ ] Images load correctly
- [ ] Navigation works
- [ ] No console errors

---

## Testing Strategy

### Unit Testing

For each component:
```typescript
// Test with database data
const school = await SchoolRepository.getById("nursery1");
const component = <ProgramsSection school={school} />;
// Verify programs render correctly

// Test with static data
const staticSchool = schools["nursery1"];
const component = <ProgramsSection school={staticSchool} />;
// Verify programs render correctly
```

### Integration Testing

For all 30 schools:
```typescript
for (const schoolId of Object.keys(schools)) {
  // Render school page
  const page = await renderSchoolPage(schoolId);
  
  // Verify all sections render
  expect(page).toContainElement("HeroSection");
  expect(page).toContainElement("ProgramsSection");
  expect(page).toContainElement("EventsSection");
  expect(page).toContainElement("GallerySection");
}
```

### Fallback Testing

```typescript
// Disable database
jest.mock("@/lib/db/repositories", () => ({
  SchoolRepository: {
    getById: jest.fn().mockRejectedValue(new Error("DB Error")),
  },
}));

// Verify fallback to static data
const school = await getSchoolData("nursery1");
expect(school).toEqual(schools["nursery1"]);
```

---

## Performance Metrics

### Expected Performance

- Database query: ~5-10ms
- Static fallback: <1ms
- Page load: ~20-40ms
- Build time: <2 minutes

### Optimization Tips

1. Use ISR (Incremental Static Regeneration)
2. Implement Redis caching
3. Optimize database queries
4. Use connection pooling

---

## Rollback Plan

If issues occur:

1. **Revert to static data**: Comment out database queries, use static data
2. **Partial rollback**: Revert specific themes if needed
3. **Full rollback**: Restore from git if necessary

---

## Timeline

### Phase 1: Nursery Themes 2-5
- Estimated time: 30 minutes
- 36 components

### Phase 2: Primary Themes 1-5
- Estimated time: 45 minutes
- 45 components

### Phase 3: Secondary Themes 1-5
- Estimated time: 60 minutes
- 55 components

### Phase 4: Testing & Verification
- Estimated time: 30 minutes
- All 30 schools

**Total**: 2-3 hours

---

## Success Criteria

✓ All 142 components updated  
✓ All 30 schools render correctly  
✓ Database queries working  
✓ Fallback logic verified  
✓ No console errors  
✓ Performance acceptable  
✓ All tests passing  

---

## Notes

- Use templates from `lib/refactor-templates.ts`
- Maintain consistent formatting
- Add comments explaining database interactions
- Preserve all existing styling
- Test after each theme update
- Commit changes frequently

---

**Status**: Ready for batch refactoring

**Next Step**: Begin updating Nursery Theme 2

