# Nursery Theme 2 - Modular Components

This theme features a bold, playful design with green/teal gradients and rotated elements. It has been modularized into reusable components for better maintainability and multi-page routing support.

## Design Features

- Green and teal gradient color scheme
- Bold, black typography
- Rounded corners with large border radius
- Rotated elements for playful effect
- Side-by-side hero layout
- Badge-style labels
- Hover effects with rotation and scale

## Component Structure

```
themes/nursery/theme2/
├── components/
│   ├── Layout.tsx           # Main layout wrapper with Navbar and Footer
│   ├── Navbar.tsx           # Navigation bar with dynamic school links
│   ├── Footer.tsx           # Footer with school info and links
│   ├── HeroSection.tsx      # Side-by-side hero with decorative elements
│   ├── AboutSection.tsx     # About section with rotating cards
│   ├── ProgramsSection.tsx  # Programs listing with side-by-side layout
│   ├── EventsSection.tsx    # Upcoming events display
│   ├── GallerySection.tsx   # Photo gallery with gradient backgrounds
│   ├── ContactSection.tsx   # Contact information cards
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

## Design Elements

### Color Scheme
- Primary: Green (#059669) to Teal (#10b981) gradients
- Accents: Pink, Blue, Yellow
- Background: White with gradient sections

### Typography
- Font Weight: Black (900) for headings
- Bold for labels and buttons
- Large text sizes for impact

### Shapes
- Rounded corners: `rounded-[2rem]` to `rounded-[3rem]`
- Rotated elements: `rotate-3`, `rotate-12`
- Circular decorative elements

### Hover Effects
- Scale transformations
- Rotation effects
- Shadow enhancements
- Border color changes

## Usage

### In a page component:

```tsx
import Layout from "../../../themes/nursery/theme2/components/Layout";
import AboutSection from "../../../themes/nursery/theme2/components/AboutSection";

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
- Gradient backgrounds
- Bold, playful nursery-appropriate design
- Transform effects for interactivity

## Testing

Test with schools using theme2:
- `/nursery2` - Sunshine Kids Nursery
- `/nursery7` - Giggles & Grins Nursery
