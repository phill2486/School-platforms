/**
 * Secondary Theme 4 - Footer Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";

export default function Footer({ school }: { school: any }) {
  return (
    <footer className="bg-slate-800 py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-black mb-4">{school.name}</h3>
            <p className="text-slate-400 text-lg">{school.tagline}</p>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href={`/${school.id}`} className="text-slate-400 hover:text-white transition font-semibold">Home</Link></li>
              <li><Link href={`/${school.id}/about`} className="text-slate-400 hover:text-white transition font-semibold">About</Link></li>
              <li><Link href={`/${school.id}/departments`} className="text-slate-400 hover:text-white transition font-semibold">Departments</Link></li>
              <li><Link href={`/${school.id}/admissions`} className="text-slate-400 hover:text-white transition font-semibold">Admissions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Resources</h3>
            <ul className="space-y-3">
              <li><Link href={`/${school.id}/news`} className="text-slate-400 hover:text-white transition font-semibold">News</Link></li>
              <li><Link href={`/${school.id}/gallery`} className="text-slate-400 hover:text-white transition font-semibold">Gallery</Link></li>
              <li><Link href={`/${school.id}/contact`} className="text-slate-400 hover:text-white transition font-semibold">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Contact</h3>
            <ul className="space-y-3 text-slate-400">
              <li>{school.contact.phone}</li>
              <li className="text-sm">{school.contact.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center">
          <p className="text-slate-400 text-lg font-semibold">
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
