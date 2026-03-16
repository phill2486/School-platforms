import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";
import MobileMenu from "../../../../app/components/MobileMenu";

/**
 * Navbar Component - Secondary Theme 1
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Features:
 * - Responsive design with mobile menu
 * - Secondary-specific navigation (Departments, Admissions, News)
 * - Dynamic school branding
 * - Sticky positioning
 * - Uses normalized school data for consistent field access
 */
export default function Navbar({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);

  const links = [
    { href: `/${normalizedSchool.id}`, label: 'Home' },
    { href: `/${normalizedSchool.id}/about`, label: 'About' },
    { href: `/${normalizedSchool.id}/departments`, label: 'Departments' },
    { href: `/${normalizedSchool.id}/admissions`, label: 'Admissions' },
    { href: `/${normalizedSchool.id}/news`, label: 'News' },
    { href: `/${normalizedSchool.id}/gallery`, label: 'Gallery' },
    { href: `/${normalizedSchool.id}/contact`, label: 'Contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and School Name */}
          <Link href={`/${normalizedSchool.id}`} className="flex items-center space-x-4">
            <div 
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg"
              style={{ backgroundColor: normalizedSchool.primary_color }}
            >
              {normalizedSchool.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900">{normalizedSchool.name}</h1>
              <p className="text-xs sm:text-sm text-gray-600">{normalizedSchool.city}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {links.map((link) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu */}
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
