import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import type { School as DBSchool } from "@/lib/db/validation";

interface ThemeComponent {
  default: React.ComponentType<{ school: DBSchool }>;
}

/**
 * School Home Page
 * 
 * Database-Only Integration
 * 
 * Dynamically loads and renders the appropriate theme component
 * based on school type and theme selection.
 * 
 * Data Flow:
 * 1. Fetch school from database using SchoolRepository
 * 2. If school not found, trigger 404
 * 3. Load theme component based on school.type and school.theme_id
 * 4. Pass school data to theme component for rendering
 * 
 * Displays: Hero + About + Programs/Departments sections
 */
export default async function SchoolPage({ 
  params 
}: { 
  params: Promise<{ School: string }> 
}) {
  const { School: schoolId } = await params;
  
  // Fetch from database only
  const school = await SchoolRepository.getById(schoolId);

  // Use notFound() for invalid school IDs
  if (!school) {
    notFound();
  }

  try {
    // Determine theme path based on school data
    const themeId = school.theme_id;
    const schoolType = school.type;
    
    const ThemeModule = await import(
      `../../themes/${schoolType}/${themeId}/index.tsx`
    ) as ThemeComponent;
    
    const ThemeComponent = ThemeModule.default;

    return <ThemeComponent school={school} />;
  } catch (error) {
    console.error("Error loading theme:", error);
    notFound();
  }
}
