import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "@/app/components/MobileMenu";

/**
 * Nursery Theme 1 - Navbar Component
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
  
  const links = [
    { href: `/${normalized.id}`, label: 'Home' },
    { href: `/${normalized.id}/about`, label: 'About' },
    { href: `/${normalized.id}/programs`, label: 'Programs' },
    { href: `/${normalized.id}/events`, label: 'Events' },
    { href: `/${normalized.id}/gallery`, label: 'Gallery' },
    { href: `/${normalized.id}/contact`, label: 'Contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and School Name */}
          <Link href={`/${normalized.id}`} className="flex items-center space-x-3">
            <div 
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg"
              style={{ backgroundColor: normalized.primaryColor }}
            >
              {normalized.name.charAt(0)}
            </div>
            <div>
              <span className="text-lg sm:text-2xl font-bold text-gray-900">{normalized.name}</span>
              <p className="text-xs sm:text-sm text-gray-500">{normalized.city}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {links.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-gray-700 hover:text-purple-600 font-medium transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu */}
          <MobileMenu 
            school={normalized} 
            links={links}
            textColor="text-gray-700"
            hoverColor="hover:text-purple-600"
          />
        </div>
      </div>
    </nav>
  );
}
