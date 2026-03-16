import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "../../../../app/components/MobileMenu";

/**
 * Nursery Theme 5 - Navbar Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database (snake_case) and static (camelCase) formats.
 */
export default function Navbar({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  // Mobile navigation links for nursery schools
  const links = [
    { href: `/${normalizedSchool.id}`, label: 'Home' },
    { href: `/${normalizedSchool.id}/about`, label: 'About' },
    { href: `/${normalizedSchool.id}/programs`, label: 'Programs' },
    { href: `/${normalizedSchool.id}/events`, label: 'Events' },
    { href: `/${normalizedSchool.id}/gallery`, label: 'Gallery' },
    { href: `/${normalizedSchool.id}/contact`, label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href={`/${normalizedSchool.id}`} className="flex items-center space-x-3">
            <div 
              className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transform rotate-6 hover:rotate-0 transition-transform"
              style={{ backgroundColor: normalizedSchool.primary_color }}
            >
              <span className="text-lg sm:text-2xl transform -rotate-6">🌟</span>
            </div>
            <div>
              <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {normalizedSchool.name}
              </span>
              <p className="text-xs text-blue-600">{normalizedSchool.city}</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-6">
            {links.map((item) => (
              <Link 
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 font-semibold transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>
            ))}
          </div>
          {/* Mobile navigation menu */}
          <MobileMenu 
            school={normalizedSchool} 
            links={links}
            textColor="text-gray-700"
            hoverColor="hover:text-blue-600"
          />
        </div>
      </div>
    </nav>
  );
}
