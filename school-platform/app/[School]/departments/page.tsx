import { schools, School } from "../../../data/schools";
import { notFound } from "next/navigation";

type SchoolKey = keyof typeof schools;

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  DepartmentsSection: React.ComponentType<{ school: School }>;
  ProgramsSection: React.ComponentType<{ school: School }>;
}

/**
 * Departments Page (Secondary Schools)
 * 
 * This route handles both:
 * - /departments for secondary schools (uses DepartmentsSection)
 * - Falls back to ProgramsSection for nursery/primary schools
 * 
 * This provides route compatibility across all school types.
 */
export default async function DepartmentsPage({ 
  params 
}: { 
  params: Promise<{ School: string }> 
}) {
  const { School: schoolId } = await params;
  const school = schools[schoolId as SchoolKey];

  if (!school) {
    notFound();
  }

  try {
    const ThemeModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/Layout`
    ) as { default: ThemeComponents["Layout"] };
    
    const Layout = ThemeModule.default;

    // Try to load DepartmentsSection for secondary schools
    if (school.type === "secondary") {
      try {
        const DepartmentsModule = await import(
          `../../../themes/${school.type}/${school.theme}/components/DepartmentsSection`
        ) as { default: ThemeComponents["DepartmentsSection"] };
        
        const DepartmentsSection = DepartmentsModule.default;

        return (
          <Layout school={school}>
            <DepartmentsSection school={school} />
          </Layout>
        );
      } catch {
        // Fall through to ProgramsSection if DepartmentsSection doesn't exist
      }
    }

    // Fallback to ProgramsSection for nursery/primary or if DepartmentsSection missing
    const ProgramsModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/ProgramsSection`
    ) as { default: ThemeComponents["ProgramsSection"] };
    
    const ProgramsSection = ProgramsModule.default;

    return (
      <Layout school={school}>
        <ProgramsSection school={school} />
      </Layout>
    );
  } catch (error) {
    console.error("Error loading departments/programs page:", error);
    notFound();
  }
}
