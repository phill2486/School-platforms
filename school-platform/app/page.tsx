import Link from "next/link";
import { SchoolRepository } from "../lib/db/repositories";

export default async function Home() {
  // Get all schools from database
  const schoolList = await SchoolRepository.getAll();
  const nurserySchools = schoolList.filter(s => s.type === "nursery");
  const primarySchools = schoolList.filter(s => s.type === "primary");
  const secondarySchools = schoolList.filter(s => s.type === "secondary");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            School Platform
          </h1>
          <p className="text-xl text-gray-600">
            Browse our collection of 30 schools across Uganda
          </p>
        </div>

        {/* Nursery Schools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="text-4xl mr-3">🎨</span>
            Nursery Schools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nurserySchools.map(school => (
              <Link 
                key={school.id} 
                href={`/${school.id}`}
                className="block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div 
                  className="h-32 flex items-center justify-center text-white text-6xl"
                  style={{ backgroundColor: school.primary_color }}
                >
                  {school.name.charAt(0)}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition">
                    {school.name}
                  </h3>
                  <p className="text-gray-600 mb-2">{school.tagline}</p>
                  <p className="text-sm text-gray-500">📍 {school.city}</p>
                  <p className="text-xs text-gray-400 mt-2">Theme: {school.theme_id}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Primary Schools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="text-4xl mr-3">📚</span>
            Primary Schools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {primarySchools.map(school => (
              <Link 
                key={school.id} 
                href={`/${school.id}`}
                className="block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div 
                  className="h-32 flex items-center justify-center text-white text-6xl"
                  style={{ backgroundColor: school.primary_color }}
                >
                  {school.name.charAt(0)}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                    {school.name}
                  </h3>
                  <p className="text-gray-600 mb-2">{school.tagline}</p>
                  <p className="text-sm text-gray-500">📍 {school.city}</p>
                  <p className="text-xs text-gray-400 mt-2">Theme: {school.theme_id}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Secondary Schools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="text-4xl mr-3">🎓</span>
            Secondary Schools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondarySchools.map(school => (
              <Link 
                key={school.id} 
                href={`/${school.id}`}
                className="block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div 
                  className="h-32 flex items-center justify-center text-white text-6xl"
                  style={{ backgroundColor: school.primary_color }}
                >
                  {school.name.charAt(0)}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition">
                    {school.name}
                  </h3>
                  <p className="text-gray-600 mb-2">{school.tagline}</p>
                  <p className="text-sm text-gray-500">📍 {school.city}</p>
                  <p className="text-xs text-gray-400 mt-2">Theme: {school.theme_id}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
