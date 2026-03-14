import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "../../../../app/components/MobileMenu";

/**
 * Primary Theme 4 - Navbar Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders navigation with theme-specific styling.
 */
export default function Navbar({ school }: { school: any }) {
  // Normalize school data to ensure both field formats are available
  const normalized = normalizeSchoolData(school);

  // Mobile navigation links for primary schools
  const links = [
    { href: `/${normalized.id}`, label: 'Home' },
    { href: `/${normalized.id}/about`, label: 'About' },
    { href: `/${normalized.id}/programs`, label: 'Programs' },
    { href: `/${normalized.id}/events`, label: 'Events' },
    { href: `/${normalized.id}/gallery`, label: 'Gallery' },
    { href: `/${normalized.id}/contact`, label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href={`/${normalized.id}`} className="flex items-center space-x-4">
            <div 
              className="w-10 h-10 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-white"
              style={{ backgroundColor: normalized.primaryColor }}
            >
              <span className="text-lg sm:text-3xl font-bold">{normalized.name.charAt(0)}</span>
            </div>
            <div>
              <span className="text-lg sm:text-3xl font-extrabold text-gray-900">{normalized.name}</span>
              <p className="text-xs sm:text-sm text-orange-600 font-semibold">{normalized.city}</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-8">
            {links.map((item) => (
              <Link 
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-orange-600 font-bold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          {/* Mobile navigation menu */}
          <MobileMenu 
            school={normalized} 
            links={links}
            textColor="text-gray-700"
            hoverColor="hover:text-orange-600"
          />
        </div>
      </div>
    </nav>
  );
}
