import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School } from "@/lib/db/validation";

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  ContactSection: React.ComponentType<{ school: School }>;
}

export default async function ContactPage({ 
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
    
    const ContactModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/ContactSection`
    ) as { default: ThemeComponents["ContactSection"] };
    
    const Layout = ThemeModule.default;
    const ContactSection = ContactModule.default;

    return (
      <Layout school={school}>
        <ContactSection school={school} />
      </Layout>
    );
  } catch (error) {
    notFound();
  }
}
