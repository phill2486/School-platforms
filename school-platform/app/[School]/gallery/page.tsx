import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School } from "@/lib/db/validation";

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
  const school = await SchoolRepository.getById(schoolId);

  if (!school) {
    notFound();
  }

  try {
    const ThemeModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/Layout`
    ) as { default: ThemeComponents["Layout"] };
    
    const GalleryModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/GallerySection`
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
