import { notFound } from "next/navigation";
import { SchoolRepository } from "@/lib/db/repositories";
import { schools, School } from "../../data/schools";
import type { School as DBSchool } from "@/lib/db/validation";

type SchoolKey = keyof typeof schools;

interface ThemeComponent {
  default: React.ComponentType<{ school: School | DBSchool }>;
}

/**
 * School Home Page
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Dynamically loads and renders the appropriate theme component
 * based on school type and theme selection.
 * 
 * Data Flow:
 * 1. Fetch school from database using SchoolRepository
 * 2. If database fails or school not found, fall back to static data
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
  
  // Try database first, fall back to static data
  let school: School | DBSchool | null = null;
  
  try {
    school = await SchoolRepository.getById(schoolId);
  } catch (error) {
    console.warn(`Database error fetching school ${schoolId}, using static data:`, error);
    school = schools[schoolId as SchoolKey] || null;
  }

  // Use notFound() for invalid school IDs
  if (!school) {
    notFound();
  }

  try {
    // Determine theme path based on school data
    // Database uses theme_id, static data uses theme
    const themeId = "theme_id" in school ? school.theme_id : school.theme;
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
