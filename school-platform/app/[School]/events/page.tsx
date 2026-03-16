import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School } from "@/lib/db/validation";

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  EventsSection: React.ComponentType<{ school: School }>;
}

export default async function EventsPage({ 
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
    
    const EventsModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/EventsSection`
    ) as { default: ThemeComponents["EventsSection"] };
    
    const Layout = ThemeModule.default;
    const EventsSection = EventsModule.default;

    return (
      <Layout school={school}>
        <EventsSection school={school} />
      </Layout>
    );
  } catch (error) {
    notFound();
  }
}
