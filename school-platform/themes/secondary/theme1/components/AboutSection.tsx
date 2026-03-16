import type { School } from "@/lib/db/validation";

export default function AboutSection({ school }: { school: School }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Our School</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full mb-8"
            style={{ backgroundColor: school.primary_color }}
          ></div>
          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
