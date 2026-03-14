import Link from "next/link";
import { School } from "../../../../data/schools";

export default function Footer({ school }: { school: School }) {
  return (
    <footer 
      className="py-12 px-4 sm:px-6 lg:px-8 text-white"
      style={{ backgroundColor: school.primaryColor }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{school.name}</h3>
            <p className="text-white/90">{school.tagline}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${school.id}`} className="text-white/80 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/about`} className="text-white/80 hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/departments`} className="text-white/80 hover:text-white transition">
                  Departments
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/admissions`} className="text-white/80 hover:text-white transition">
                  Admissions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${school.id}/news`} className="text-white/80 hover:text-white transition">
                  News
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/gallery`} className="text-white/80 hover:text-white transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href={`/${school.id}/contact`} className="text-white/80 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-white/90">
              <li>{school.contact.phone}</li>
              <li className="text-sm">{school.contact.email}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/80">
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
