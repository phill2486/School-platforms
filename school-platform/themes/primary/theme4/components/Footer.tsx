import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Primary Theme 4 - Footer Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders footer with theme-specific styling.
 */
export default function Footer({ school }: { school: any }) {
  return (
    <footer 
      className="py-16 px-4 sm:px-6 lg:px-8 text-white"
      style={{ 
        background: `linear-gradient(135deg, ${school.primaryColor} 0%, ${school.secondaryColor} 100%)` 
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-black mb-4">{school.name}</h3>
            <p className="text-white/90 text-lg">{school.tagline}</p>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href={`/${school.id}`} className="text-white/80 hover:text-white transition font-semibold">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/about`} className="text-white/80 hover:text-white transition font-semibold">
                  About
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/programs`} className="text-white/80 hover:text-white transition font-semibold">
                  Programs
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/events`} className="text-white/80 hover:text-white transition font-semibold">
                  Events
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/contact`} className="text-white/80 hover:text-white transition font-semibold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Contact</h3>
            <ul className="space-y-3 text-white/90">
              <li>{school.contact.phone}</li>
              <li className="text-sm">{school.contact.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/90 text-lg font-semibold">
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
