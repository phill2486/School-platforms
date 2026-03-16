/**
 * Secondary Theme 5 - Navbar Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";
import MobileMenu from "../../../../app/components/MobileMenu";

export default function Navbar({ school }: { school: any }) {
  // Mobile navigation links for secondary schools
  const links = [
    { href: `/${school.id}`, label: 'Home' },
    { href: `/${school.id}/about`, label: 'About' },
    { href: `/${school.id}/departments`, label: 'Departments' },
    { href: `/${school.id}/admissions`, label: 'Admissions' },
    { href: `/${school.id}/news`, label: 'News' },
    { href: `/${school.id}/gallery`, label: 'Gallery' },
    { href: `/${school.id}/contact`, label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-indigo-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href={`/${school.id}`} className="flex items-center space-x-3">
            <div 
              className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
              style={{ backgroundColor: school.primary_color }}
            >
              <span className="text-lg sm:text-2xl font-bold">{school.name.charAt(0)}</span>
            </div>
            <div>
              <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {school.name}
              </span>
              <p className="text-xs text-indigo-600">{school.city}</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-6">
            {links.map((item) => (
              <Link 
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-indigo-600 font-semibold transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all"></span>
              </Link>
            ))}
          </div>
          {/* Mobile navigation menu */}
          <MobileMenu 
            school={school} 
            links={links}
            textColor="text-gray-700"
            hoverColor="hover:text-indigo-600"
          />
        </div>
      </div>
    </nav>
  );
}
