import { schools, School } from "../../../data/schools";
import { notFound } from "next/navigation";

type SchoolKey = keyof typeof schools;

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  GallerySection: React.ComponentType<{ school: School }>;
}

export default async function GalleryPage({ 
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
    
    const GalleryModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/GallerySection`
    ) as { default: ThemeComponents["GallerySection"] };
    
    const Layout = ThemeModule.default;
    const GallerySection = GalleryModule.default;

    return (
      <Layout school={school}>
        <GallerySection school={school} />
      </Layout>
    );
  } catch (error) {
    notFound();
  }
}
