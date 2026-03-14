import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - Footer Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database (snake_case) and static (camelCase) formats.
 */
export default function Footer({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);
  return (
    <footer className="bg-gradient-to-r from-orange-600 to-red-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center text-3xl shadow-2xl animate-bounce">
                🎈
              </div>
              <span className="text-3xl font-black">{normalizedSchool.name}</span>
            </div>
            <p className="text-white/90 text-lg font-semibold">
              {normalizedSchool.tagline}
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${normalizedSchool.id}`} className="text-white/80 hover:text-yellow-200 transition font-bold">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/about`} className="text-white/80 hover:text-yellow-200 transition font-bold">
                  About
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/programs`} className="text-white/80 hover:text-yellow-200 transition font-bold">
                  Programs
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/events`} className="text-white/80 hover:text-yellow-200 transition font-bold">
                  Events
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/gallery`} className="text-white/80 hover:text-yellow-200 transition font-bold">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/contact`} className="text-white/80 hover:text-yellow-200 transition font-bold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-4">Contact Info</h3>
            <ul className="space-y-3 text-white/90 font-semibold">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>{normalizedSchool.contact.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📱</span>
                <span>{normalizedSchool.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📧</span>
                <span>{normalizedSchool.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/90 text-xl font-bold">
            © {new Date().getFullYear()} {normalizedSchool.name}. Made with ❤️ and lots of fun!
          </p>
        </div>
      </div>
    </footer>
  );
}
