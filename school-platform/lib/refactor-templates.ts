/**
 * Component Refactoring Templates
 * 
 * These templates are used to systematically refactor all theme components
 * to use database queries with fallback logic.
 * 
 * Usage: Copy the appropriate template and replace placeholders
 */

// ============================================================================
// THEME INDEX TEMPLATE
// ============================================================================

export const THEME_INDEX_TEMPLATE = `import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProgramsSection from "./components/ProgramsSection";
import EventsSection from "./components/EventsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER]
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives school data from database or static fallback.
 * Normalizes data to handle both formats (database snake_case and static camelCase).
 * Passes normalized data to child components.
 */
export default function [THEME_NAME]({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  return (
    <Layout school={normalizedSchool}>
      <HeroSection school={normalizedSchool} />
      <AboutSection school={normalizedSchool} />
      <ProgramsSection school={normalizedSchool} />
      <EventsSection school={normalizedSchool} />
      <GallerySection school={normalizedSchool} />
      <ContactSection school={normalizedSchool} />
    </Layout>
  );
}`;

// ============================================================================
// SECONDARY THEME INDEX TEMPLATE (with additional sections)
// ============================================================================

export const SECONDARY_THEME_INDEX_TEMPLATE = `import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import Layout from "./components/Layout";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import DepartmentsSection from "./components/DepartmentsSection";
import AdmissionsSection from "./components/AdmissionsSection";
import NewsSection from "./components/NewsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";

/**
 * Secondary Theme [THEME_NUMBER]
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives school data from database or static fallback.
 * Normalizes data to handle both formats (database snake_case and static camelCase).
 * Passes normalized data to child components.
 */
export default function SecondaryTheme[THEME_NUMBER]({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  return (
    <Layout school={normalizedSchool}>
      <HeroSection school={normalizedSchool} />
      <AboutSection school={normalizedSchool} />
      <DepartmentsSection school={normalizedSchool} />
      <AdmissionsSection school={normalizedSchool} />
      <NewsSection school={normalizedSchool} />
      <GallerySection school={normalizedSchool} />
      <ContactSection school={normalizedSchool} />
    </Layout>
  );
}`;

// ============================================================================
// LAYOUT TEMPLATE
// ============================================================================

export const LAYOUT_TEMPLATE = `import Navbar from "./Navbar";
import Footer from "./Footer";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER] - Layout Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent theme component.
 * Passes data to Navbar and Footer components.
 */
export default function Layout({ 
  school, 
  children 
}: { 
  school: any; 
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <Navbar school={school} />
      {children}
      <Footer school={school} />
    </div>
  );
}`;

// ============================================================================
// NAVBAR TEMPLATE
// ============================================================================

export const NAVBAR_TEMPLATE = `import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "@/app/components/MobileMenu";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER] - Navbar Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders navigation with theme-specific styling.
 */
export default function Navbar({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  // Determine navigation links based on school type
  const isSecondary = normalized.type === "secondary";
  
  const navLinks = isSecondary
    ? [
        { href: \`/\${normalized.id}\`, label: "Home" },
        { href: \`/\${normalized.id}/about\`, label: "About" },
        { href: \`/\${normalized.id}/departments\`, label: "Departments" },
        { href: \`/\${normalized.id}/admissions\`, label: "Admissions" },
        { href: \`/\${normalized.id}/news\`, label: "News" },
        { href: \`/\${normalized.id}/gallery\`, label: "Gallery" },
        { href: \`/\${normalized.id}/contact\`, label: "Contact" },
      ]
    : [
        { href: \`/\${normalized.id}\`, label: "Home" },
        { href: \`/\${normalized.id}/about\`, label: "About" },
        { href: \`/\${normalized.id}/programs\`, label: "Programs" },
        { href: \`/\${normalized.id}/events\`, label: "Events" },
        { href: \`/\${normalized.id}/gallery\`, label: "Gallery" },
        { href: \`/\${normalized.id}/contact\`, label: "Contact" },
      ];

  return (
    <nav 
      className="sticky top-0 z-50 shadow-lg"
      style={{ backgroundColor: normalized.primaryColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={\`/\${normalized.id}\`} className="flex items-center space-x-2">
            <div className="text-white font-bold text-xl">{normalized.name}</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-white hover:bg-opacity-20 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <MobileMenu school={normalized} links={navLinks} />
          </div>
        </div>
      </div>
    </nav>
  );
}`;

// ============================================================================
// FOOTER TEMPLATE
// ============================================================================

export const FOOTER_TEMPLATE = `import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER] - Footer Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders footer with contact information.
 */
export default function Footer({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);

  return (
    <footer 
      className="text-white py-12 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: normalized.primaryColor }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* School Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{normalized.name}</h3>
            <p className="text-white/80">{normalized.tagline}</p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="text-white/80 mb-2">📧 {normalized.email}</p>
            <p className="text-white/80 mb-2">📞 {normalized.phone}</p>
            <p className="text-white/80">📍 {normalized.address}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/80">
              <li><a href={\`/\${normalized.id}/about\`} className="hover:text-white">About</a></li>
              <li><a href={\`/\${normalized.id}/gallery\`} className="hover:text-white">Gallery</a></li>
              <li><a href={\`/\${normalized.id}/contact\`} className="hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} {normalized.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}`;

// ============================================================================
// PROGRAMS SECTION TEMPLATE
// ============================================================================

export const PROGRAMS_SECTION_TEMPLATE = `import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER] - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches programs from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders programs in a grid layout.
 */
export default async function ProgramsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs to handle both database and static formats
  const programs = programsData.map(normalizeProgramData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primaryColor;

  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <div 
                className="w-14 h-14 rounded-lg mb-6 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                {index + 1}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {program.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`;

// ============================================================================
// EVENTS SECTION TEMPLATE
// ============================================================================

export const EVENTS_SECTION_TEMPLATE = `import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER] - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches events from database with fallback to static data.
 * Normalizes event data to handle both formats.
 * Renders events in a grid layout.
 */
export default async function EventsSection({ school }: { school: any }) {
  // Fetch events from database with fallback to static data
  const eventsData = await getEventsData(school.id);
  
  // Normalize events to handle both database and static formats
  const events = eventsData.map(normalizeEventData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primaryColor;

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all border-l-4"
              style={{ borderColor: primaryColor }}
            >
              <div className="text-sm font-semibold text-gray-500 mb-2">
                📅 {event.date}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {event.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`;

// ============================================================================
// GALLERY SECTION TEMPLATE
// ============================================================================

export const GALLERY_SECTION_TEMPLATE = `import { getGalleryData, normalizeGalleryData } from "@/lib/db/fetch-school-data";

/**
 * [SCHOOL_TYPE] Theme [THEME_NUMBER] - Gallery Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches gallery from database with fallback to static data.
 * Normalizes gallery data to handle both formats.
 * Renders gallery in a grid layout.
 */
export default async function GallerySection({ school }: { school: any }) {
  // Fetch gallery from database with fallback to static data
  const galleryData = await getGalleryData(school.id);
  
  // Normalize gallery to handle both database and static formats
  const gallery = normalizeGalleryData(galleryData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primaryColor;

  if (!gallery || gallery.length === 0) {
    return null;
  }

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Gallery</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="aspect-square bg-gray-200 overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end">
                <div className="w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-semibold">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`;

// ============================================================================
// DEPARTMENTS SECTION TEMPLATE (Secondary only)
// ============================================================================

export const DEPARTMENTS_SECTION_TEMPLATE = `import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Secondary Theme [THEME_NUMBER] - Departments Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches departments (programs) from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders departments in a grid layout.
 */
export default async function DepartmentsSection({ school }: { school: any }) {
  // Fetch departments (programs) from database with fallback to static data
  const departmentsData = await getProgramsData(school.id);
  
  // Normalize departments to handle both database and static formats
  const departments = departmentsData.map(normalizeProgramData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primaryColor;

  return (
    <section id="departments" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Departments</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <div 
                className="w-14 h-14 rounded-lg mb-6 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                {index + 1}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {dept.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {dept.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`;

// ============================================================================
// NEWS SECTION TEMPLATE (Secondary only)
// ============================================================================

export const NEWS_SECTION_TEMPLATE = `import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

/**
 * Secondary Theme [THEME_NUMBER] - News Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches news (events) from database with fallback to static data.
 * Normalizes event data to handle both formats.
 * Renders news in a grid layout.
 */
export default async function NewsSection({ school }: { school: any }) {
  // Fetch news (events) from database with fallback to static data
  const newsData = await getEventsData(school.id);
  
  // Normalize news to handle both database and static formats
  const news = newsData.map(normalizeEventData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primaryColor;

  return (
    <section id="news" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all border-l-4"
              style={{ borderColor: primaryColor }}
            >
              <div className="text-sm font-semibold text-gray-500 mb-2">
                📰 {item.date}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}`;
