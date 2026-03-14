# Multi-Page Routing Architecture

## URL Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    Homepage (/)                              │
│                                                              │
│  Lists all 30 schools organized by type                     │
│  (Nursery, Primary, Secondary)                              │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       │ Click on a school
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              School Home (/{schoolId})                       │
│                                                              │
│  Components: Navbar + Hero + About + Programs + Footer      │
│                                                              │
│  Example: /nursery1                                          │
└──────────────────────┬───────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┬──────────────┐
        │              │              │              │
        ▼              ▼              ▼              ▼
┌──────────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐
│    About     │ │ Programs │ │  Events  │ │   Gallery    │
│              │ │          │ │          │ │              │
│ /nursery1/   │ │/nursery1/│ │/nursery1/│ │  /nursery1/  │
│   about      │ │ programs │ │  events  │ │   gallery    │
└──────────────┘ └──────────┘ └──────────┘ └──────────────┘
        │              │              │              │
        └──────────────┴──────────────┴──────────────┘
                       │
                       ▼
                ┌──────────────┐
                │   Contact    │
                │              │
                │  /nursery1/  │
                │   contact    │
                └──────────────┘
```

## Component Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    User Visits URL                           │
│                  (e.g., /nursery1/about)                     │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              Next.js Route Handler                           │
│         (app/[School]/about/page.tsx)                        │
│                                                              │
│  1. Extract school ID from URL params                        │
│  2. Fetch school data from schools.ts                        │
│  3. Determine theme (school.type + school.theme)             │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│           Dynamic Component Import                           │
│                                                              │
│  Import: themes/{type}/{theme}/components/Layout             │
│  Import: themes/{type}/{theme}/components/AboutSection       │
│                                                              │
│  Example: themes/nursery/theme1/components/...               │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 Render Page                                  │
│                                                              │
│  <Layout school={school}>                                    │
│    <AboutSection school={school} />                          │
│  </Layout>                                                   │
└─────────────────────────────────────────────────────────────┘
```

## Navigation Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      Navbar                                  │
│                                                              │
│  [Logo] School Name                                          │
│                                                              │
│  [Home] [About] [Programs] [Events] [Gallery] [Contact]     │
│     │      │        │         │         │         │         │
│     │      │        │         │         │         │         │
└─────┼──────┼────────┼─────────┼─────────┼─────────┼─────────┘
      │      │        │         │         │         │
      │      │        │         │         │         │
      ▼      ▼        ▼         ▼         ▼         ▼
   /{id}  /{id}/  /{id}/   /{id}/   /{id}/   /{id}/
          about   programs  events   gallery  contact
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   schools.ts                                 │
│                                                              │
│  {                                                           │
│    nursery1: {                                               │
│      id: "nursery1",                                         │
│      name: "Little Stars Nursery",                           │
│      type: "nursery",                                        │
│      theme: "theme1",                                        │
│      city: "Kampala",                                        │
│      primaryColor: "#1e40af",                                │
│      ...                                                     │
│    }                                                         │
│  }                                                           │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       │ Passed as prop
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Layout Component                            │
│                                                              │
│  - Receives school object                                    │
│  - Passes to Navbar (for links)                              │
│  - Passes to Footer (for info)                               │
│  - Wraps children (page content)                             │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       │ Passed to children
                       ▼
┌─────────────────────────────────────────────────────────────┐
│               Section Components                             │
│                                                              │
│  - AboutSection uses school.about                            │
│  - ProgramsSection uses school.programs                      │
│  - EventsSection uses school.events                          │
│  - GallerySection uses school.gallery                        │
│  - ContactSection uses school.contact                        │
│  - All use school.primaryColor for branding                  │
└─────────────────────────────────────────────────────────────┘
```

## Theme Resolution

```
URL: /nursery1/about
     └─┬─┘
       │
       ▼
School ID: "nursery1"
       │
       ▼
Lookup in schools.ts
       │
       ▼
School Object: {
  type: "nursery",
  theme: "theme1",
  ...
}
       │
       ▼
Import Path: themes/nursery/theme1/components/
       │
       ▼
Components:
  - Layout.tsx
  - AboutSection.tsx
```

## Page Composition

### Home Page (/{schoolId})
```
┌─────────────────────────────────┐
│          Navbar                 │
├─────────────────────────────────┤
│       HeroSection               │
├─────────────────────────────────┤
│      AboutSection               │
├─────────────────────────────────┤
│     ProgramsSection             │
├─────────────────────────────────┤
│          Footer                 │
└─────────────────────────────────┘
```

### Individual Pages (/{schoolId}/about)
```
┌─────────────────────────────────┐
│          Navbar                 │
├─────────────────────────────────┤
│                                 │
│      AboutSection               │
│      (Full Page)                │
│                                 │
├─────────────────────────────────┤
│          Footer                 │
└─────────────────────────────────┘
```

## Benefits of This Architecture

1. **Modular**: Each section is independent
2. **Reusable**: Components used across multiple pages
3. **Maintainable**: Easy to update individual sections
4. **Scalable**: Simple to add new pages or sections
5. **Dynamic**: Theme and content loaded based on school
6. **Type-Safe**: TypeScript ensures correct prop usage
7. **SEO-Friendly**: Each page has its own URL
8. **Performance**: Code splitting per route
