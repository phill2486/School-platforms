# Nursery Theme 5 - Glassmorphism Dreams

A modern nursery theme featuring blue/purple gradients with glassmorphism effects and gradient text.

## Design Characteristics

- **Color Scheme**: Blue-to-purple-to-pink gradients
- **Typography**: Black font-weight with gradient text effects
- **Layout Style**: Glassmorphism with backdrop-blur
- **Visual Elements**: Gradient text, rounded-3xl cards, star icons
- **Background**: Multi-color gradient base
- **Animations**: Scale transforms, translate effects

## Components

### Layout Components
- `Layout.tsx` - Main wrapper with gradient background
- `Navbar.tsx` - Glassmorphic navbar with backdrop-blur
- `Footer.tsx` - Gradient footer with multiple colors

### Section Components
- `HeroSection.tsx` - Large gradient text hero with glassmorphic elements
- `AboutSection.tsx` - Glassmorphic cards with gradient icons
- `ProgramsSection.tsx` - Program cards with backdrop-blur
- `EventsSection.tsx` - Event cards with glassmorphism
- `GallerySection.tsx` - Gallery with gradient circular icons
- `ContactSection.tsx` - Contact cards with gradient backgrounds

## Usage

```tsx
import NurseryTheme5 from '@/themes/nursery/theme5';

<NurseryTheme5 school={schoolData} />
```

## Key Features

- `backdrop-blur-sm` and `backdrop-blur-lg` for glassmorphism
- `bg-clip-text text-transparent` for gradient text
- `bg-white/60` and `bg-white/80` for translucent backgrounds
- Rounded-3xl containers throughout
- Multi-color gradient combinations
- Star emoji (🌟) with rotation effects

## Color Palette

- Primary: Blue-600 to Purple-600 to Pink-600 gradients
- Accent: Cyan, Pink, Orange, Green variations
- Background: White with opacity (white/60, white/80)
- Text: Gradient text for headings, Gray for body
- Borders: Blue-200, subtle and clean

## Glassmorphism Effects

- `bg-white/60 backdrop-blur-sm` - Main card style
- `bg-white/80 backdrop-blur-lg` - Navbar style
- `bg-white/20 backdrop-blur-sm` - Accent elements

## Animations

- `hover:scale-110` on cards and icons
- `hover:-translate-y-2` on feature cards
- `group-hover:translate-x-1` on buttons
- Smooth transitions throughout

## Best For

Schools that want a modern, trendy design with glassmorphism effects and vibrant gradient aesthetics.
