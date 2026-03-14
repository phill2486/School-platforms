import { schools, School } from "../../../data/schools";
import { notFound } from "next/navigation";

type SchoolKey = keyof typeof schools;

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
  const school = schools[schoolId as SchoolKey];

  if (!school) {
    notFound();
  }

  try {
    const ThemeModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/Layout`
    ) as { default: ThemeComponents["Layout"] };
    
    const ProgramsModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/ProgramsSection`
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
