import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 2 - Footer Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders footer with contact information and navigation links.
 */
export default function Footer({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);

  return (
    <footer className="bg-gradient-to-r from-green-600 to-teal-600 py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
                🌱
              </div>
              <span className="text-3xl font-black">{normalized.name}</span>
            </div>
            <p className="text-white/90 text-lg leading-relaxed">
              {normalized.tagline}
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-4">Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${normalized.id}`} className="text-white/80 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${normalized.id}/about`} className="text-white/80 hover:text-white transition">
                  About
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
            <h3 className="text-2xl font-black mb-4">Contact</h3>
            <ul className="space-y-2 text-white/90">
              <li>{normalized.phone}</li>
              <li>{normalized.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/80 text-lg">
            © {new Date().getFullYear()} {normalized.name}. Made with 💚
          </p>
        </div>
      </div>
    </footer>
  );
}
