import Link from "next/link";
import type { School } from "@/lib/db/validation";

export default function HeroSection({ school }: { school: School }) {
  return (
    <section 
      className="relative py-32 md:py-40 px-4 sm:px-6 lg:px-8"
      style={{ 
        background: `linear-gradient(135deg, ${school.primary_color} 0%, ${school.secondary_color} 100%)` 
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {school.name}
          </h1>
          <p className="text-2xl md:text-3xl mb-4 font-light">
            {school.tagline}
          </p>
          <p className="text-xl mb-8">
            📍 {school.city}, Uganda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={`/${school.id}/admissions`}
              className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Apply Now
            </Link>
            <Link 
              href={`/${school.id}/about`}
              className="px-8 py-4 bg-white/10 text-white border-2 border-white rounded-lg font-semibold hover:bg-white/20 transition backdrop-blur-sm"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
