# Nursery Theme 1 - Modular Components

This theme has been modularized into reusable components for better maintainability and multi-page routing support.

## Component Structure
- Layout.tsx: Main layout wrapper with Navbar and Footer
- Navbar.tsx: Navigation bar with dynamic school links
- Footer.tsx: Footer with school info and links
- HeroSection.tsx: Hero banner with school name and CTA
- AboutSection.tsx: About section with features
- ProgramsSection.tsx: Programs/Activities listing
- EventsSection.tsx: Upcoming events
- GallerySection.tsx: Photo gallery
- ContactSection.tsx: Contact information
- index.ts: Component exports
- index.tsx: Main theme entry (Home page)

## Multi-Page Routing
- `/{schoolId}/` - Home page (Hero + About + Programs)
- `/{schoolId}/about` - About page
- `/{schoolId}/programs` - Programs page
- `/{schoolId}/events` - Events page
- `/{schoolId}/gallery` - Gallery page
- `/{schoolId}/contact` - Contact page

## Component Props
All components accept a single `school` prop:
```typescript
interface ComponentProps {
  school: School;
}
```

---

This document provides a reference for theme1 modularization and routing.