import type { School } from "@/lib/db/validation";

export default function Hero({ school }: { school: School }) {
  return (
    <section 
      className="relative py-32 md:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${school.primary_color} 0%, ${school.secondary_color} 100%)` 
      }}
    >
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          {school.name}
        </h1>
        <p className="text-2xl md:text-4xl text-white/95 mb-6 font-light">
          {school.tagline}
        </p>
        <p className="text-xl md:text-2xl text-white/80 mb-10">
          {school.city}, Uganda
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#contact"
            className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Get in Touch
          </a>
          <a 
            href="#programs"
            className="px-8 py-4 bg-white/10 text-white border-2 border-white rounded-lg font-semibold hover:bg-white/20 transition backdrop-blur-sm"
          >
            Explore Programs
          </a>
        </div>
      </div>
    </section>
  );
}
