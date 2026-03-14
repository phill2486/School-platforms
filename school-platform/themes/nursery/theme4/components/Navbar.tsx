import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "../../../../app/components/MobileMenu";

/**
 * Nursery Theme 4 - Navbar Component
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
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 to-red-500 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href={`/${normalizedSchool.id}`} className="flex items-center space-x-4">
            <div className="w-10 h-10 sm:w-16 sm:h-16 bg-yellow-300 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
              <span className="text-lg sm:text-4xl">🎈</span>
            </div>
            <div>
              <span className="text-xl sm:text-3xl font-black text-white drop-shadow-lg">{normalizedSchool.name}</span>
              <p className="text-xs sm:text-sm text-yellow-200 font-bold">{normalizedSchool.city}</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-8">
            {links.map((item) => (
              <Link 
                key={item.label}
                href={item.href}
                className="text-white hover:text-yellow-200 font-black transition text-lg transform hover:scale-110"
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
            hoverColor="hover:text-orange-500"
          />
        </div>
      </div>
    </nav>
  );
}
