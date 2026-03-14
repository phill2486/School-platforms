import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "../../../../app/components/MobileMenu";

/**
 * Nursery Theme 2 - Navbar Component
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
  
  // Define navigation links for nursery/primary schools
  const links = [
    { href: `/${normalized.id}`, label: 'Home' },
    { href: `/${normalized.id}/about`, label: 'About' },
    { href: `/${normalized.id}/programs`, label: 'Programs' },
    { href: `/${normalized.id}/events`, label: 'Events' },
    { href: `/${normalized.id}/gallery`, label: 'Gallery' },
    { href: `/${normalized.id}/contact`, label: 'Contact' },
  ];

  return (
    <nav className="bg-gradient-to-r from-green-400 to-teal-400 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 sm:h-24">
          {/* Logo and School Name */}
          <Link href={`/${normalized.id}`} className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl transform rotate-12">
              <span className="text-2xl sm:text-4xl transform -rotate-12">🌱</span>
            </div>
            <div>
              <span className="text-lg sm:text-3xl font-black text-white">{normalized.name}</span>
              <p className="text-xs sm:text-sm text-white/90">{normalized.city}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 lg:space-x-8">
            {links.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-white hover:text-yellow-200 font-bold transition text-sm lg:text-lg"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu */}
          <MobileMenu 
            school={normalized} 
            links={links}
            textColor="text-white"
            hoverColor="hover:text-yellow-200"
          />
        </div>
      </div>
    </nav>
  );
}
