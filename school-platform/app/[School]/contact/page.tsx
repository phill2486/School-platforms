import { schools, School } from "../../../data/schools";
import { notFound } from "next/navigation";

type SchoolKey = keyof typeof schools;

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
  const school = schools[schoolId as SchoolKey];

  if (!school) {
    notFound();
  }

  try {
    const ThemeModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/Layout`
    ) as { default: ThemeComponents["Layout"] };
    
    const ContactModule = await import(
      `../../../themes/${school.type}/${school.theme}/components/ContactSection`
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
