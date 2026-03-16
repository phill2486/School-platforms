import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School } from "@/lib/db/validation";

interface ThemeComponents {
  Layout: React.ComponentType<{ school: School; children: React.ReactNode }>;
  NewsSection: React.ComponentType<{ school: School }>;
  EventsSection: React.ComponentType<{ school: School }>;
}

/**
 * News Page (Secondary Schools)
 * 
 * This route handles both:
 * - /news for secondary schools (uses NewsSection)
 * - Falls back to EventsSection for nursery/primary schools
 * 
 * This provides route compatibility across all school types.
 */
export default async function NewsPage({ 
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

    // Try to load NewsSection for secondary schools
    if (school.type === "secondary") {
      try {
        const NewsModule = await import(
          `../../../themes/${school.type}/${school.theme_id}/components/NewsSection`
        ) as { default: ThemeComponents["NewsSection"] };
        
        const NewsSection = NewsModule.default;

        return (
          <Layout school={school}>
            <NewsSection school={school} />
          </Layout>
        );
      } catch {
        // Fall through to EventsSection if NewsSection doesn't exist
      }
    }

    // Fallback to EventsSection for nursery/primary or if NewsSection missing
    const EventsModule = await import(
      `../../../themes/${school.type}/${school.theme_id}/components/EventsSection`
    ) as { default: ThemeComponents["EventsSection"] };
    
    const EventsSection = EventsModule.default;

    return (
      <Layout school={school}>
        <EventsSection school={school} />
      </Layout>
    );
  } catch (error) {
    console.error("Error loading news/events page:", error);
    notFound();
  }
}
