import { schools, School } from "../../../data/schools";
import { notFound } from "next/navigation";

type SchoolKey = keyof typeof schools;

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  AboutSection: React.ComponentType<{ school: School }>;
}

export default async function AboutPage({ 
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
    
    const AboutModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/AboutSection`
    ) as { default: ThemeComponents["AboutSection"] };
    
    const Layout = ThemeModule.default;
    const AboutSection = AboutModule.default;

    return (
      <Layout school={school}>
        <AboutSection school={school} />
      </Layout>
    );
  } catch (error) {
    notFound();
  }
}
