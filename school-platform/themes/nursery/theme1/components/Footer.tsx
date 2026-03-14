import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - Footer Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders footer with contact information and navigation.
 */
export default function Footer({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  return (
    <footer 
      className="py-16 px-4 sm:px-6 lg:px-8 text-white"
      style={{ backgroundColor: normalized.primaryColor }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-2xl">
                {normalized.name.charAt(0)}
              </div>
              <span className="text-2xl font-bold">{normalized.name}</span>
            </div>
            <p className="text-white/90 leading-relaxed">
              {normalized.tagline}
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${normalized.id}`} className="text-white/80 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${normalized.id}/about`} className="text-white/80 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={`/${normalized.id}/programs`} className="text-white/80 hover:text-white transition">
                  Programs
                </Link>
              </li>
              <li>
                <Link href={`/${normalized.id}/events`} className="text-white/80 hover:text-white transition">
                  Events
                </Link>
              </li>
              <li>
                <Link href={`/${normalized.id}/gallery`} className="text-white/80 hover:text-white transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href={`/${normalized.id}/contact`} className="text-white/80 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>{normalized.contact.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📱</span>
                <span>{normalized.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📧</span>
                <span>{normalized.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/80 text-lg">
            © {new Date().getFullYear()} {normalized.name}. All rights reserved. Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
