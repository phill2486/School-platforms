import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School } from "@/lib/db/validation";

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  AdmissionsSection: React.ComponentType<{ school: School }>;
}

/**
 * Admissions Page (Secondary Schools)
 * 
 * Displays admissions information for secondary schools.
 * For nursery/primary schools without AdmissionsSection,
 * shows a placeholder with contact information.
 */
export default async function AdmissionsPage({ 
  params 
}: { 
  params: Promise<{ School: string }> 
}) {
  const { School: schoolId } = await params;
  const school = await SchoolRepository.getById(schoolId);

  if (!school) {
    notFound();
  }

  try {
    const ThemeModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/Layout`
    ) as { default: ThemeComponents["Layout"] };
    
    const Layout = ThemeModule.default;

    // Try to load AdmissionsSection (primarily for secondary schools)
    try {
      const AdmissionsModule = await import(
        `../../../themes/${school.type}/${school.theme_id}/components/AdmissionsSection`
      ) as { default: ThemeComponents["AdmissionsSection"] };
      
      const AdmissionsSection = AdmissionsModule.default;

      return (
        <Layout school={school}>
          <AdmissionsSection school={school} />
        </Layout>
      );
    } catch {
      // Fallback placeholder for schools without AdmissionsSection
      return (
        <Layout school={school}>
          <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Admissions Information
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                For admissions inquiries, please contact us directly.
              </p>
              <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Admissions</h3>
                <div className="space-y-3 text-lg text-gray-700">
                  <p>📧 {school.email}</p>
                  <p>📞 {school.phone}</p>
                  <p>📍 {school.address}</p>
                </div>
              </div>
            </div>
          </section>
        </Layout>
      );
    }
  } catch (error) {
    console.error("Error loading admissions page:", error);
    notFound();
  }
}
