import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School } from "@/lib/db/validation";

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  ProgramsSection: React.ComponentType<{ school: School }>;
}

export default async function ProgramsPage({ 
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
    
    const ProgramsModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/ProgramsSection`
    ) as { default: ThemeComponents["ProgramsSection"] };
    
    const Layout = ThemeModule.default;
    const ProgramsSection = ProgramsModule.default;

    return (
      <Layout school={school}>
        <ProgramsSection school={school} />
      </Layout>
    );
  } catch (error) {
    notFound();
  }
}
