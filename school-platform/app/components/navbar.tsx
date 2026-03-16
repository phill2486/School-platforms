import type { School } from "@/lib/db/validation";

export default function Navbar({ school }: { school: School }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
              style={{ backgroundColor: school.primary_color }}
            >
              {school.name.charAt(0)}
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900 block">{school.name}</span>
              <span className="text-xs text-gray-500">{school.city}</span>
            </div>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-700 hover:text-gray-900 font-medium transition">About</a>
            <a href="#programs" className="text-gray-700 hover:text-gray-900 font-medium transition">Programs</a>
            <a href="#events" className="text-gray-700 hover:text-gray-900 font-medium transition">Events</a>
            <a href="#gallery" className="text-gray-700 hover:text-gray-900 font-medium transition">Gallery</a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 font-medium transition">Contact</a>
          </div>
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
