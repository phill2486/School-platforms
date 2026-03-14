# Nursery Theme 1 - Modular Components

This theme has been modularized into reusable components for better maintainability and multi-page routing support.

## Component Structure

```
themes/nursery/theme1/
├── components/
│   ├── Layout.tsx           # Main layout wrapper with Navbar and Footer
│   ├── Navbar.tsx           # Navigation bar with dynamic school links
│   ├── Footer.tsx           # Footer with school info and links
│   ├── HeroSection.tsx      # Hero banner with school name and CTA
│   ├── AboutSection.tsx     # About section with features
│   ├── ProgramsSection.tsx  # Programs/Activities listing
│   ├── EventsSection.tsx    # Upcoming events
│   ├── GallerySection.tsx   # Photo gallery
│   ├── ContactSection.tsx   # Contact information
│   └── index.ts            # Component exports
└── index.tsx               # Main theme entry (Home page)
```

## Multi-Page Routing

The theme supports the following routes:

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

The `School` interface includes:
- `id`: School identifier
- `name`: School name
- `city`: Location
- `tagline`: School motto
- `primaryColor`: Brand color
- `secondaryColor`: Secondary brand color
- `about`: Description
- `programs`: Array of programs
- `events`: Array of events
- `gallery`: Array of gallery items
- `contact`: Contact information

## Usage

### In a page component:

```tsx
import Layout from "../../../themes/nursery/theme1/components/Layout";
import AboutSection from "../../../themes/nursery/theme1/components/AboutSection";

export default function AboutPage({ school }) {
  return (
    <Layout school={school}>
      <AboutSection school={school} />
    </Layout>
  );
}
```

## Navigation

The Navbar component automatically generates links using the school's ID:
- Home: `/{school.id}`
- About: `/{school.id}/about`
- Programs: `/{school.id}/programs`
- Events: `/{school.id}/events`
- Gallery: `/{school.id}/gallery`
- Contact: `/{school.id}/contact`

## Styling

All components use Tailwind CSS with:
- Responsive design (mobile-first)
- Dynamic colors from school object
- Smooth transitions and hover effects
- Playful, colorful nursery-appropriate design
