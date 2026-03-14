import { School } from "../../../../data/schools";

export default function AboutSection({ school }: { school: School }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-semibold mb-4">
            About Us
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Academic Excellence & Leadership
          </h2>
        </div>
        <div className="bg-gray-50 rounded-2xl p-10 shadow-lg">
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
