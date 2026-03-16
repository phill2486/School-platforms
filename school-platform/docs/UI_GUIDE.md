# UI Guide: Navbar Mobile Navigation

## Overview
This guide helps you systematically update all remaining Navbar components to include mobile navigation for a consistent, responsive user experience.

## Themes to Update
- Nursery: theme2, theme3, theme4, theme5
- Primary: theme1, theme2, theme3, theme4, theme5
- Secondary: theme2, theme3, theme4, theme5

## Update Pattern

### Step 1: Add Import
```typescript
import MobileMenu from "../../../../app/components/MobileMenu";
```

### Step 2: Define Links Array
```typescript
const links = [
  { href: `/${school.id}`, label: 'Home' },
  { href: `/${school.id}/about`, label: 'About' },
  { href: `/${school.id}/programs`, label: 'Programs' },
  { href: `/${school.id}/events`, label: 'Events' },
  { href: `/${school.id}/gallery`, label: 'Gallery' },
  { href: `/${school.id}/contact`, label: 'Contact' },
];
```

### Step 3: Integrate MobileMenu
Add the MobileMenu component to your Navbar for mobile navigation.

## Testing
- Hamburger icon appears on mobile
- Menu slides in smoothly
- Links navigate correctly
- Menu closes on backdrop click
- Animations work smoothly

---

Refer to this guide whenever updating or refactoring Navbar components for mobile support.