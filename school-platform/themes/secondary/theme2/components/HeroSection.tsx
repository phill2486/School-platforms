import Link from "next/link";
import type { School } from "@/lib/db/validation";

export default function HeroSection({ school }: { school: School }) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-4 py-2 bg-white/10 text-white rounded-full font-semibold mb-6 backdrop-blur-sm">
            Welcome to
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {school.name}
          </h1>
          <p className="text-2xl text-gray-300 mb-4 font-medium">
            {school.tagline}
          </p>
          <p className="text-lg text-gray-400 mb-8">
            📍 {school.city}, Uganda
          </p>
          <Link 
            href={`/${school.id}/admissions`}
            className="inline-block px-8 py-4 text-white rounded-lg font-semibold hover:shadow-xl transition"
            style={{ backgroundColor: school.primary_color }}
          >
            Apply for Admission
          </Link>
        </div>
        <div className="relative">
          <div 
            className="w-full h-96 rounded-2xl shadow-2xl"
            style={{ backgroundColor: school.primary_color }}
          ></div>
        </div>
      </div>
    </section>
  );
}
