import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "../../../../app/components/MobileMenu";

/**
 * Primary Theme 2 - Navbar Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database (snake_case) and static (camelCase) formats.
 */
export default function Navbar({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  // Mobile navigation links for primary schools
  const links = [
    { href: `/${normalizedSchool.id}`, label: 'Home' },
    { href: `/${normalizedSchool.id}/about`, label: 'About' },
    { href: `/${normalizedSchool.id}/programs`, label: 'Programs' },
    { href: `/${normalizedSchool.id}/events`, label: 'Events' },
    { href: `/${normalizedSchool.id}/gallery`, label: 'Gallery' },
    { href: `/${normalizedSchool.id}/contact`, label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-green-600 to-teal-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href={`/${normalizedSchool.id}`} className="flex items-center space-x-3">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white rounded-lg flex items-center justify-center shadow-xl">
              <span 
                className="text-lg sm:text-2xl font-bold"
                style={{ color: normalizedSchool.primary_color }}
              >
                {normalizedSchool.name.charAt(0)}
              </span>
            </div>
            <div>
              <span className="text-lg sm:text-2xl font-bold text-white">{normalizedSchool.name}</span>
              <p className="text-xs sm:text-sm text-white/90">{normalizedSchool.city}</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-6">
            {links.map((item) => (
              <Link 
                key={item.label}
                href={item.href}
                className="text-white hover:text-green-200 font-semibold transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
          {/* Mobile navigation menu */}
          <MobileMenu 
            school={normalizedSchool} 
            links={links}
            textColor="text-gray-700"
            hoverColor="hover:text-green-600"
          />
        </div>
      </div>
    </nav>
  );
}
