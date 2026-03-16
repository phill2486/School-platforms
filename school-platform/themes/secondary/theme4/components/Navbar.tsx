/**
 * Secondary Theme 4 - Navbar Component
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
    <nav className="sticky top-0 z-50 bg-slate-800 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href={`/${school.id}`} className="flex items-center space-x-4">
            <div 
              className="w-10 h-10 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center text-white shadow-2xl border-4 border-slate-700"
              style={{ backgroundColor: school.primary_color }}
            >
              <span className="text-lg sm:text-3xl font-bold">{school.name.charAt(0)}</span>
            </div>
            <div>
              <span className="text-lg sm:text-3xl font-extrabold text-white">{school.name}</span>
              <p className="text-xs sm:text-sm text-slate-400 font-semibold">{school.city}</p>
            </div>
          </Link>
          <div className="hidden md:flex space-x-8">
            {links.map((item) => (
              <Link 
                key={item.label}
                href={item.href}
                className="text-slate-300 hover:text-white font-bold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          {/* Mobile navigation menu */}
          <MobileMenu 
            school={school} 
            links={links}
            textColor="text-gray-700"
            hoverColor="hover:text-slate-800"
          />
        </div>
      </div>
    </nav>
  );
}
