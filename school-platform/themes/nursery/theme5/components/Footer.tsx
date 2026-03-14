import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - Footer Component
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
    <footer className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl">
                🌟
              </div>
              <span className="text-2xl font-bold">{normalizedSchool.name}</span>
            </div>
            <p className="text-white/90 leading-relaxed">
              {normalizedSchool.tagline}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${normalizedSchool.id}`} className="text-white/80 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/about`} className="text-white/80 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/programs`} className="text-white/80 hover:text-white transition">
                  Programs
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/events`} className="text-white/80 hover:text-white transition">
                  Events
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/gallery`} className="text-white/80 hover:text-white transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href={`/${normalizedSchool.id}/contact`} className="text-white/80 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span className="text-sm">{normalizedSchool.contact.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📱</span>
                <span>{normalizedSchool.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📧</span>
                <span className="text-sm">{normalizedSchool.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/90 text-lg">
            © {new Date().getFullYear()} {normalizedSchool.name}. All rights reserved. Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
