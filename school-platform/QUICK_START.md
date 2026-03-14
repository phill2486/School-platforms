# Quick Start Guide - Modular Multi-Page School Platform

## Test the Implementation

### 1. Start the Development Server

```bash
cd school-platform
npm run dev
```

### 2. Visit the Homepage

Open your browser to: `http://localhost:3000`

You'll see a directory of all 30 schools organized by type.

### 3. Test Multi-Page Navigation

Click on any nursery school with theme1 (e.g., "Little Stars Nursery"):

**Available Routes:**

- **Home**: `/nursery1`
  - Displays: Hero + About + Programs sections
  
- **About**: `/nursery1/about`
  - Displays: About section only
  
- **Programs**: `/nursery1/programs`
  - Displays: Programs section only
  
- **Events**: `/nursery1/events`
  - Displays: Events section only
  
- **Gallery**: `/nursery1/gallery`
  - Displays: Gallery section only
  
- **Contact**: `/nursery1/contact`
  - Displays: Contact section only

### 4. Navigation Features

- Click the school logo/name to return home
- Use the navigation menu to switch between pages
- Footer links also navigate between pages
- All links dynamically use the current school's ID

## Component Architecture

### Layout Structure

Every page uses this structure:

```
┌─────────────────────────────────┐
│         Navbar                  │ ← Consistent across all pages
├─────────────────────────────────┤
│                                 │
│      Page Content               │ ← Changes per route
│      (Hero, About, etc.)        │
│                                 │
├─────────────────────────────────┤
│         Footer                  │ ← Consistent across all pages
└─────────────────────────────────┘
```

### Component Props

All components receive the same prop:

```typescript
{ school: School }
```

Where `School` contains:
- Basic info (name, city, tagline)
- Branding (colors, logo)
- Content (about, programs, events, gallery, contact)

## Schools with Theme1

Test these nursery schools (all use theme1):

- `/nursery1` - Little Stars Nursery
- `/nursery6` - Tiny Tots Nursery

## File Locations

### Components
```
themes/nursery/theme1/components/
├── Layout.tsx           # Wrapper with Navbar + Footer
├── Navbar.tsx           # Navigation bar
├── Footer.tsx           # Footer
├── HeroSection.tsx      # Hero banner
├── AboutSection.tsx     # About section
├── ProgramsSection.tsx  # Programs section
├── EventsSection.tsx    # Events section
├── GallerySection.tsx   # Gallery section
└── ContactSection.tsx   # Contact section
```

### Routes
```
app/[School]/
├── page.tsx            # Home page
├── about/page.tsx      # About page
├── programs/page.tsx   # Programs page
├── events/page.tsx     # Events page
├── gallery/page.tsx    # Gallery page
└── contact/page.tsx    # Contact page
```

## Customization

### To Modify a Section

1. Navigate to: `themes/nursery/theme1/components/`
2. Edit the relevant component (e.g., `AboutSection.tsx`)
3. Changes apply to all pages using that component

### To Add a New Page

1. Create new component in `themes/nursery/theme1/components/`
2. Create new route in `app/[School]/newpage/page.tsx`
3. Import and use the component with Layout
4. Add link to Navbar and Footer

### To Change Styling

All components use Tailwind CSS. Modify classes directly in component files.

Dynamic colors come from `school.primaryColor` and `school.secondaryColor`.

## Troubleshooting

### Page Not Found
- Verify school ID exists in `data/schools.ts`
- Check that school has correct theme assigned
- Ensure component files exist in theme folder

### Styling Issues
- Check Tailwind classes are correct
- Verify `school.primaryColor` is valid hex color
- Ensure responsive classes are applied

### Navigation Not Working
- Verify school ID is being passed correctly
- Check Link components use correct href format
- Ensure Layout component wraps page content

## Next Steps

1. Apply same pattern to other themes (theme2-5)
2. Add more page types (admissions, staff, etc.)
3. Implement mobile menu for responsive navigation
4. Add page transitions and animations
5. Create admin panel for content management

## Support

For detailed documentation, see:
- `MODULAR_STRUCTURE.md` - Complete architecture overview
- `themes/nursery/theme1/README.md` - Theme-specific docs
