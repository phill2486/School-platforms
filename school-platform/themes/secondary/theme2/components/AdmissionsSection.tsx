import Link from "next/link";
import type { School } from "@/lib/db/validation";

export default function AdmissionsSection({ school }: { school: School }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-semibold mb-4">
            Admissions
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Join Our School
          </h2>
        </div>
        <div 
          className="rounded-2xl p-12 shadow-lg text-white"
          style={{ backgroundColor: school.primary_color }}
        >
          <h3 className="text-3xl font-bold mb-6 text-center">Application Process</h3>
          <p className="text-lg leading-relaxed text-center mb-8 text-white/90">
            We seek students who demonstrate academic potential, strong character, and a commitment to excellence. Our admissions team is here to guide you through every step of the process.
          </p>
          <div className="text-center">
            <Link 
              href={`/${school.id}/contact`}
              className="inline-block px-10 py-4 bg-white rounded-lg font-semibold hover:shadow-xl transition"
              style={{ color: school.primary_color }}
            >
              Contact Admissions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
