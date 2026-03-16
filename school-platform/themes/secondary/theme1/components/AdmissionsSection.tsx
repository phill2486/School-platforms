import Link from "next/link";
import type { School } from "@/lib/db/validation";

export default function AdmissionsSection({ school }: { school: School }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Admissions</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full mb-8"
            style={{ backgroundColor: school.primary_color }}
          ></div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-12 shadow-lg">
          <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">Join Our Community</h3>
          <p className="text-lg text-gray-700 leading-relaxed text-center mb-8">
            We welcome students who are committed to academic excellence and personal growth. Our admissions process is designed to identify students who will thrive in our rigorous academic environment.
          </p>
          <div className="text-center">
            <Link 
              href={`/${school.id}/contact`}
              className="inline-block px-10 py-4 text-white rounded-lg font-semibold hover:shadow-xl transition"
              style={{ backgroundColor: school.primary_color }}
            >
              Contact Admissions Office
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
